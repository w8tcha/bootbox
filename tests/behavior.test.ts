import { describe, afterEach, it, expect, vi } from 'vitest';
import * as bootstrap from 'bootstrap';
import * as bootbox from '../src/bootbox';
import { version } from '../package.json';

const pressEnter = (element: Element) => {
	const event = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
	element.dispatchEvent(event);
	return event;
};

const accept = (dialog: HTMLElement) => dialog.querySelector<HTMLElement>('.bootbox-accept')!.click();

const inputOptions: any[] = [
	{ value: 'a', text: 'Option A' },
	{ value: 'b', text: 'Option B' }
];

afterEach(() => {
	vi.restoreAllMocks();
	document.body.innerHTML = '';
});

describe('public API', () => {
	it('exposes the package version', () => {
		expect(bootbox.VERSION).toBe(version);
	});

	it('returns a single locale, normalizing its name', () => {
		expect(bootbox.getLocale('de').CANCEL).toBe('Abbrechen');
		expect(bootbox.getLocale('pt-BR')).toBe(bootbox.getAllLocales().ptBR);
	});

	it('returns all locales', () => {
		expect(Object.keys(bootbox.getAllLocales())).toEqual(expect.arrayContaining(['en', 'de', 'zhCN']));
	});

	it('refuses to remove the "en" fallback locale', () => {
		expect(() => bootbox.removeLocale('en')).toThrowError('cannot be removed');
		expect(bootbox.getLocale('en')).toBeDefined();
	});

	it('init returns the supplied value, or bootstrap by default', () => {
		const custom = () => {};
		expect(bootbox.init(custom)).toBe(custom);
		expect(bootbox.init()).toBe(bootstrap);
	});

	it('hideAll hides bootbox modals and ignores elements without a modal instance', () => {
		const { _modal } = bootbox.dialog({ message: 'test' });
		const hide = vi.spyOn(_modal, 'hide');
		const stray = document.createElement('div');
		stray.className = 'bootbox';
		document.body.append(stray);

		expect(() => bootbox.hideAll()).not.toThrow();
		expect(hide).toHaveBeenCalledOnce();
	});
});

describe('focus when shown', () => {
	it('focuses the accept button of an alert', () => {
		const { _element } = bootbox.alert({ message: 'test', animate: false });
		expect(document.activeElement).toBe(_element.querySelector('.bootbox-accept'));
	});

	it('focuses the accept button of a confirm', () => {
		const { _element } = bootbox.confirm({ message: 'test', animate: false, callback: () => true });
		expect(document.activeElement).toBe(_element.querySelector('.bootbox-accept'));
	});

	it('focuses the input of a prompt', () => {
		const { _element } = bootbox.prompt({ title: 'test', animate: false, callback: () => true });
		expect(document.activeElement).toBe(_element.querySelector('input'));
	});

	it('does not fail for a dialog without an accept button', () => {
		const { _element } = bootbox.dialog({ message: 'test', animate: false });
		expect(document.activeElement).toBe(_element);
	});
});

describe('dialog options', () => {
	it('sets the id of the dialog', () => {
		expect(bootbox.dialog({ message: 'test', id: 'my-dialog' })._element.id).toBe('my-dialog');
	});

	it('sets the id and disabled state of a button', () => {
		const { _element } = bootbox.dialog({
			message: 'test',
			buttons: { save: { label: 'Save', className: '', id: 'save-button', disabled: true } as any }
		});
		const button = _element.querySelector<HTMLButtonElement>('#save-button')!;

		expect(button.textContent).toBe('Save');
		expect(button.disabled).toBe(true);
	});

	it('appends a message passed as an element', () => {
		const message = document.createElement('p');
		const { _element } = bootbox.dialog({ message: message as any });

		expect(message.parentElement).toBe(_element.querySelector('.bootbox-body'));
	});

	it('omits the close button and header when neither is wanted', () => {
		const { _element } = bootbox.dialog({ message: 'test', closeButton: false });
		expect(_element.querySelector('.modal-header')).toBeNull();
	});

	it('shows a title without a close button', () => {
		const { _element } = bootbox.dialog({ message: 'test', title: 'Title', closeButton: false });

		expect(_element.querySelector('.modal-title')!.textContent).toBe('Title');
		expect(_element.querySelector('.bootbox-close-button')).toBeNull();
	});

	it('invokes onShow and onShown with the dialog as context', () => {
		const onShow = vi.fn();
		const onShown = vi.fn();
		const { _element } = bootbox.dialog({ message: 'test', animate: false, onShow, onShown });

		expect(onShow).toHaveBeenCalledOnce();
		expect(onShow.mock.contexts[0]).toBe(_element);
		expect(onShown).toHaveBeenCalledOnce();
		expect(onShown.mock.contexts[0]).toBe(_element);
	});

	it('invokes onHide and onHidden', () => {
		const onHide = vi.fn();
		const onHidden = vi.fn();
		const { _modal } = bootbox.dialog({ message: 'test', animate: false, onHide, onHidden });

		_modal.hide();

		expect(onHide).toHaveBeenCalledOnce();
		expect(onHidden).toHaveBeenCalledOnce();
	});

	it.each(['onShow', 'onShown', 'onHide', 'onHidden'])('throws when %s is not a function', name => {
		expect(() => bootbox.dialog({ message: 'test', [name]: 'nope' }))
			.toThrowError(`Argument supplied to "${name}" must be a function`);
	});

	it('does not remove the dialog when a child element fires the hidden event', () => {
		const { _element } = bootbox.dialog({ message: '<div class="child"></div>' });

		_element.querySelector('.child')!.dispatchEvent(new Event('hidden.bs.modal', { bubbles: true }));

		expect(_element.isConnected).toBe(true);
	});

	it('does not dismiss when the mouse was pressed inside the content', () => {
		const onEscape = vi.fn();
		const { _element } = bootbox.dialog({ message: 'test', backdrop: true, onEscape });

		_element.querySelector('.modal-body')!.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
		_element.dispatchEvent(new MouseEvent('click', { bubbles: true }));

		expect(onEscape).not.toHaveBeenCalled();
	});

	it('ignores clicks on buttons bootbox did not create', () => {
		const { _element, _modal } = bootbox.dialog({ message: '<button type="button" class="own">x</button>' });
		const hide = vi.spyOn(_modal, 'hide');

		_element.querySelector<HTMLElement>('.own')!.click();

		expect(hide).not.toHaveBeenCalled();
	});

	it('swaps the button order and keeps confirm as the primary button', () => {
		const { _element } = bootbox.confirm({ message: 'test', callback: () => true, swapButtonOrder: true });
		const buttons = Array.from(_element.querySelectorAll<HTMLElement>('.modal-footer button'));

		expect(buttons.map(b => b.dataset.bbHandler)).toEqual(['confirm', 'cancel']);
		expect(buttons[0].classList).toContain('btn-primary');
		expect(buttons[1].classList).toContain('btn-secondary');
	});
});

describe('prompt behaviour', () => {
	it('submits when Enter is pressed', () => {
		const callback = vi.fn();
		const { _element } = bootbox.prompt({ title: 'test', value: 'hello', callback });

		const event = pressEnter(_element.querySelector('input')!);

		expect(event.defaultPrevented).toBe(true);
		expect(callback).toHaveBeenCalledExactlyOnceWith('hello');
	});

	it('does not submit when another key is pressed', () => {
		const callback = vi.fn();
		const { _element } = bootbox.prompt({ title: 'test', callback });

		_element.querySelector('input')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', bubbles: true }));

		expect(callback).not.toHaveBeenCalled();
	});

	it('does not submit a textarea when Enter is pressed', () => {
		const callback = vi.fn();
		const { _element } = bootbox.prompt({ title: 'test', inputType: 'textarea', callback });

		const event = pressEnter(_element.querySelector('textarea')!);

		expect(event.defaultPrevented).toBe(false);
		expect(callback).not.toHaveBeenCalled();
	});

	it('blocks an invalid value and reports the custom error message', () => {
		const callback = vi.fn();
		const { _element } = bootbox.prompt({ title: 'test', required: true, errorMessage: 'Fill me in', callback });
		const input = _element.querySelector('input')!;

		accept(_element);
		expect(input.validationMessage).toBe('Fill me in');
		expect(callback).not.toHaveBeenCalled();

		input.value = 'ok';
		accept(_element);
		expect(callback).toHaveBeenCalledExactlyOnceWith('ok');
	});

	it('requires at least one checkbox when required', () => {
		const callback = vi.fn();
		const { _element } = bootbox.prompt({
			title: 'test', inputType: 'checkbox', required: true, inputOptions, callback
		});

		accept(_element);
		expect(callback).not.toHaveBeenCalled();

		_element.querySelector<HTMLInputElement>('input[value="b"]')!.checked = true;
		accept(_element);
		expect(callback).toHaveBeenCalledExactlyOnceWith(['b']);
	});

	it('returns all selected values of a required multiple select', () => {
		const callback = vi.fn();
		const { _element } = bootbox.prompt({
			title: 'test', inputType: 'select', required: true, multiple: true, inputOptions, callback
		});
		const select = _element.querySelector('select')!;
		expect(select.required).toBe(true);
		expect(select.multiple).toBe(true);

		Array.from(select.options).forEach(option => { option.selected = true; });
		accept(_element);

		expect(callback).toHaveBeenCalledExactlyOnceWith(['a', 'b']);
	});

	it('shows a message above the input', () => {
		const { _element } = bootbox.prompt({ title: 'test', message: 'Some help', callback: () => true });
		const form = _element.querySelector('form')!;

		expect(form.firstChild!.textContent).toBe('Some help');
		expect(form.querySelector('input')).not.toBeNull();
	});

	it('renders HTML in the message', () => {
		const { _element } = bootbox.prompt({ title: 'test', message: '<b>Some</b> help', callback: () => true });
		const message = _element.querySelector('form > .bootbox-prompt-message')!;

		expect(message.querySelector('b')!.textContent).toBe('Some');
		expect(message.textContent).toBe('Some help');
	});

	it('is not shown when show is false', () => {
		const { _element } = bootbox.prompt({ title: 'test', show: false, callback: () => true });
		expect(_element.classList).not.toContain('show');
	});

	describe('date limits', () => {
		const create = (min?: string, max?: string) => bootbox.prompt({
			title: 'test', inputType: 'date', min, max, callback: () => true
		})._element.querySelector('input')!;

		it('sets valid min and max values', () => {
			const input = create('2026-01-01', '2026-12-31');
			expect(input.min).toBe('2026-01-01');
			expect(input.max).toBe('2026-12-31');
		});

		it.each([
			['min', 'nope', '2026-12-31'],
			['max', '2026-01-01', 'nope']
		])('warns about an invalid %s and sets neither', (name, min, max) => {
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
			const input = create(min, max);

			expect(warn).toHaveBeenCalledExactlyOnceWith(`Invalid "${name}" date format for input type "date".`);
			expect(input.hasAttribute('min')).toBe(false);
			expect(input.hasAttribute('max')).toBe(false);
		});
	});
});

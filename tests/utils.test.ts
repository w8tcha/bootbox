import { describe, it, expect, vi } from 'vitest';
import { dateIsValid, timeIsValid, trigger } from '../src/lib/utils';

describe('utils', () => {
	it('validates ISO dates', () => {
		expect(dateIsValid('2026-01-31')).toBe(true);
		expect(dateIsValid('31.01.2026')).toBe(false);
	});

	it('validates times', () => {
		expect(timeIsValid('23:59:59')).toBe(true);
		expect(timeIsValid('24:00:00')).toBe(false);
	});

	describe('trigger', () => {
		it('calls the native method when the element has one', () => {
			const button = document.createElement('button');
			const click = vi.spyOn(button, 'click');

			trigger(button, 'click');

			expect(click).toHaveBeenCalledOnce();
		});

		it('dispatches a bubbling event for other event names', () => {
			const parent = document.createElement('div');
			const child = document.createElement('span');
			const listener = vi.fn();
			parent.append(child);
			parent.addEventListener('custom.event', listener);

			trigger(child, 'custom.event');

			expect(listener).toHaveBeenCalledOnce();
			expect(listener.mock.calls[0][0].target).toBe(child);
		});

		it('dispatches a supplied Event object as is', () => {
			const element = document.createElement('div');
			const listener = vi.fn();
			const event = new CustomEvent('custom.event');
			element.addEventListener('custom.event', listener);

			trigger(element, event);

			expect(listener).toHaveBeenCalledExactlyOnceWith(event);
		});
	});
});

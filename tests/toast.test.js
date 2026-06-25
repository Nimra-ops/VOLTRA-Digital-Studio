const { showToast, TOAST_DURATION } = require('../src/toast');

describe('showToast', () => {
  let toastEl;
  let toastTextEl;

  beforeEach(() => {
    jest.useFakeTimers();
    toastEl = document.createElement('div');
    toastTextEl = document.createElement('span');
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('sets the text content', () => {
    showToast(toastEl, toastTextEl, 'Hello');
    expect(toastTextEl.textContent).toBe('Hello');
  });

  it('adds the "show" class immediately', () => {
    showToast(toastEl, toastTextEl, 'Test');
    expect(toastEl.classList.contains('show')).toBe(true);
  });

  it('removes the "show" class after the default duration', () => {
    showToast(toastEl, toastTextEl, 'Test');
    jest.advanceTimersByTime(TOAST_DURATION - 1);
    expect(toastEl.classList.contains('show')).toBe(true);
    jest.advanceTimersByTime(1);
    expect(toastEl.classList.contains('show')).toBe(false);
  });

  it('respects custom duration', () => {
    showToast(toastEl, toastTextEl, 'Fast', 1000);
    jest.advanceTimersByTime(999);
    expect(toastEl.classList.contains('show')).toBe(true);
    jest.advanceTimersByTime(1);
    expect(toastEl.classList.contains('show')).toBe(false);
  });

  it('returns a timeout ID', () => {
    const id = showToast(toastEl, toastTextEl, 'Test');
    expect(typeof id).toBe('number');
  });

  it('overwrites previous message when called again', () => {
    showToast(toastEl, toastTextEl, 'First');
    showToast(toastEl, toastTextEl, 'Second');
    expect(toastTextEl.textContent).toBe('Second');
  });
});

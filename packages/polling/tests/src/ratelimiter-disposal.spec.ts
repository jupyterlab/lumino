// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { expect } from 'chai';

import { Debouncer, Throttler } from '@lumino/polling';

describe('@lumino/polling', () => {
  describe('RateLimiter disposal', () => {
    describe('Debouncer', () => {
      it('should reject a pending invoke() promise when disposed', async () => {
        let called = false;
        const debouncer = new Debouncer(() => {
          called = true;
        }, 1000);

        const pending = debouncer.invoke();
        debouncer.dispose();

        let reason: Error | undefined;
        try {
          await pending;
        } catch (err) {
          reason = err as Error;
        }

        expect(debouncer.isDisposed).to.equal(true);
        expect(called).to.equal(false);
        expect(reason).to.be.an('error');
        expect(reason!.message).to.equal('RateLimiter is disposed.');
      });

      it('should reject invoke() cleanly when already disposed', async () => {
        let called = false;
        const debouncer = new Debouncer(() => {
          called = true;
        }, 100);
        debouncer.dispose();

        let reason: Error | undefined;
        try {
          await debouncer.invoke();
        } catch (err) {
          reason = err as Error;
        }

        expect(called).to.equal(false);
        expect(reason).to.be.an('error');
        expect(reason!.message).to.equal('RateLimiter is disposed.');
      });
    });

    describe('Throttler', () => {
      it('should reject a pending invoke() promise when disposed', async () => {
        let called = false;
        const throttler = new Throttler(() => {
          called = true;
        }, 1000);

        const pending = throttler.invoke();
        throttler.dispose();

        let reason: Error | undefined;
        try {
          await pending;
        } catch (err) {
          reason = err as Error;
        }

        expect(throttler.isDisposed).to.equal(true);
        expect(called).to.equal(false);
        expect(reason).to.be.an('error');
        expect(reason!.message).to.equal('RateLimiter is disposed.');
      });

      it('should reject invoke() cleanly when already disposed', async () => {
        let called = false;
        const throttler = new Throttler(() => {
          called = true;
        }, 100);
        throttler.dispose();

        let reason: Error | undefined;
        try {
          await throttler.invoke();
        } catch (err) {
          reason = err as Error;
        }

        expect(called).to.equal(false);
        expect(reason).to.be.an('error');
        expect(reason!.message).to.equal('RateLimiter is disposed.');
      });
    });
  });
});

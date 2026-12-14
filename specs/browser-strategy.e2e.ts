import { expect } from 'expect-webdriverio';
import BrowserContext from '../context/BrowserContext.js';
import ChromeStrategy from '../strategies/ChromeStrategy.js';
import FirefoxStrategy from '../strategies/FirefoxStrategy.js';
import EdgeStrategy from '../strategies/EdgeStrategy.js';

describe('Strategy Pattern - Browser Selection', () => {

    it('should switch between browser strategies', async () => {

        const context = new BrowserContext(new ChromeStrategy());

        expect(context.getBrowserName()).toBe('chrome');

        context.setStrategy(new FirefoxStrategy());

        expect(context.getBrowserName()).toBe('firefox');

        context.setStrategy(new EdgeStrategy());

        expect(context.getBrowserName()).toBe('MicrosoftEdge');

    });

});
import BrowserStrategy from './BrowserStrategy.js';

export default class ChromeStrategy implements BrowserStrategy {
    getBrowserName(): string {
        return 'chrome';
    }
}
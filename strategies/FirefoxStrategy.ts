import BrowserStrategy from './BrowserStrategy.js';

export default class FirefoxStrategy implements BrowserStrategy {
    getBrowserName(): string {
        return 'firefox';
    }
}
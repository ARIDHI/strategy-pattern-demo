import BrowserStrategy from './BrowserStrategy.js';

export default class EdgeStrategy implements BrowserStrategy {
    getBrowserName(): string {
        return 'MicrosoftEdge';
    }
}

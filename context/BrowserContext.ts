import BrowserStrategy from '../strategies/BrowserStrategy.js';

export default class BrowserContext {
    constructor(private strategy: BrowserStrategy) {}

    getBrowserName(): string {
        return this.strategy.getBrowserName();
    }

    setStrategy(strategy: BrowserStrategy): void {
        this.strategy = strategy;
    }
}
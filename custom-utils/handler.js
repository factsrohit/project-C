class Handler{
    constructor() {
        this.handlerMap = {};
    }

    registerHandler(type, fn) {
        if (!this.handlerMap[type]) {
            this.handlerMap[type] = [];
        }
        this.handlerMap[type].push(fn);
    }
    registerMany(handlers) {
        handlers.forEach(h => {
            this.registerHandler(h.type, h.execute);
        });
    }
    getHandlers(type) {
        return this.handlerMap[type] || [];
    }
}

module.exports = { Handler };
export class Container {
    private static instance: Container;
    private readonly dependencies: Map<string, any> = new Map();

    private constructor() {
    }

    static getInstance(): Container {
        if (!Container.instance) {
            Container.instance = new Container();
        }
        return Container.instance;
    }

    register<T>(token: string, instance: T): void {
        this.dependencies.set(token, instance);
    }

    get<T>(token: string): T {
        const dependency = this.dependencies.get(token);
        if (!dependency) {
            throw new Error(`Dependency ${token} not found in container`);
        }
        return dependency;
    }
}

export const container = Container.getInstance();

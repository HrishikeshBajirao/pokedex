export class Cache{
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(intervalTime: number){
        this.#interval = intervalTime;
        this.#startReapLoop();
    }

    add<T>(key: string, val: T){
        const entry: CacheEntry<T> = {
            createdAt: Date.now(),
            val: val
        }
        this.#cache.set(key, entry)
    }

    get<T>(key: string){
        return this.#cache.get(key)
    }

    #reap(){
        for(const [key, value] of this.#cache){
            if(value.createdAt < Date.now() - this.#interval){
                this.#cache.delete(key);
            }
        }
    }

    #startReapLoop(){
        this.#reapIntervalId = setInterval(() => {
            this.#reap()
        }, this.#interval)
    }

    stopReapLoop(){
        clearInterval(this.#reapIntervalId)
        this.#reapIntervalId = undefined
    }
}

export type CacheEntry<T> = {
    createdAt: number
    val: T
}
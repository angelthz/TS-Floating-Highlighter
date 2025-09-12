import { Equals } from "../types/Types";

// export default class StorageManager {
//     public url: string;
//     public storageState: boolean;

//     constructor() {
//         this.url = window.location.href;
//         this.storageState = this.initStorage();
//     }

//     private initStorage(): boolean {
//         if (!localStorage.getItem(this.url))
//             localStorage.setItem(this.url, JSON.stringify([]));
//         return true;
//     }

//     private addToStorage(item) {
//         let savedItems = JSON.parse(localStorage.getItem(this.url) || "");
//         savedItems.push(item);
//         localStorage.setItem(this.url, JSON.stringify(savedItems));
//     }

//     public saveItem(selection: SelectedText) {
//         try {
//             const plainSelection: PlainSelection = selection.toPlainObject() as PlainSelection;
//             if (plainSelection !== null) {
//                 let storedItems: PlainSelection[] = JSON.parse(localStorage.getItem(this.url) || '[]');
//                 storedItems.push(plainSelection);
//                 localStorage.setItem(this.url, JSON.stringify(storedItems));
//             }
//         } catch (err) {
//             console.log(err);
//         }
//     }

//     getAll() {
//         return JSON.parse(localStorage.getItem(this.url));
//     }

//     delete() {

//     }

//     update() {
//     }
// }

export class Storage<T extends { id: string }> {
    private key: string;
    private status: boolean;

    constructor() {
        this.key = window.location.href;
        this.status = true;
        this.initStorage();
    }

    private initStorage(): boolean {
        if (!localStorage.getItem(this.key))
            localStorage.setItem(this.key, JSON.stringify([]));
        return true;
    }


    public getAllItems(): T[] {
        return JSON.parse(localStorage.getItem(this.key)!) as T[];
    }


    public saveItem(item: T): void {
        let storedItems = this.getAllItems();
        storedItems.push(item);
        localStorage.setItem(this.key, JSON.stringify(storedItems));
    }

    public getItem(id: string): T | null {
        let storedItems = this.getAllItems();
        return storedItems.find(stored => stored.id === id) || null;
    }

    public deleteItem(id: string): T | null {
        let storedItems = this.getAllItems();
        let deleted = storedItems.find(stored => stored.id === id);
        storedItems = storedItems.filter(stored => stored.id === id);
        localStorage.setItem(this.key, JSON.stringify(storedItems));
        return deleted || null;
    }

    public updateItem(item: T): void {
        let storedItems = this.getAllItems();
        let index = storedItems.findIndex(stored => stored.id === item.id);
        storedItems[index] = item;
        localStorage.setItem(this.key, JSON.stringify(storedItems));
    }
}







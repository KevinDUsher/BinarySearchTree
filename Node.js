class Node{
    constructor(v){
        this._value = v;
        this._leftNode = null;
        this._rightNode = null;
        this._parentNode = null;
    }

    set leftNode(v){
        this._leftNode = v;
    }

    get leftNode(){
        return this._leftNode;
    }

    set rightNode(v){
        this._rightNode = v;
    }

    get rightNode(){
        return this._rightNode;
    }

    set value(v){
        this._value = v;
    }

    get value(){
        return this._value;
    }

    set parentNode(v){
        this._parentNode = v;
    }

    get parentNode(){
        return this._parentNode;
    }
}
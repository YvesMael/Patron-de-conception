

// implementation class

class ModelInteger extends Observable {
    static Max = 10;
    static Min = 0
    constructor(){
        super();
        this.i = 0;
    }

    init(){
        this.set(0);
    }

    set(x){
        if(this.i != x){
            this.i = x;
            if(this.i > ModelInteger.Max) this.i = ModelInteger.Max;
            if(this.i < ModelInteger.Min) this.i = ModelInteger.Min;
            this.notifyObservers();
        }
    }

    getI(){
        return this.i;
    }

    plus(){
        this.set(this.i+1);
        return;
    }

    moins(){
        this.set(this.i-1);
        return;
    }

    verifBornes(){

    }
}

class ModelActivation extends Observable{
    constructor(){
        super();
        this.state = false;
    }

    set(state){
        this.state = state;
        this.notifyObservers();
    }
}
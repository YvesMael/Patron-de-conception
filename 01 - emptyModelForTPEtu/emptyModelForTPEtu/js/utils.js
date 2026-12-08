// utils classes

class Observable {

  constructor(){
    this.listObserver = [];
  }

  addObserver(observer){
    if((observer instanceof Observer)){
      this.listObserver.push(observer);
      return true;
    }
    return false;
  }

  notifyObservers(object = null){
    for(let i=0; i<this.listObserver.length; i++){
      this.listObserver[i].update(this, object);
    }
    return;
  }

  clearObservers(){
    //...
  }

  removeObserver(observer){
    //...
  }
}

class Observer {
  update(observable, object){
    throw new Error("Pas encore implémentée");
  }
}

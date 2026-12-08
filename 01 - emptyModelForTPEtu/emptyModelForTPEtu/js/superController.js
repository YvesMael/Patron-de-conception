class superController{
    constructor(model1, model2){
        this.model1 = model1;
        this.model2 = model2;

        let controller1 = new Controler(this.model1, new ModelActivation());
        let controller2 = new Controler(this.model2, new ModelActivation());

        let synchro = new UpdateSynchronize(this.model1, this.model2);
        this.model1.addObserver(synchro);
        this.model2.addObserver(synchro);
        this.model1.init(); // init était avant dans controller mais vu que lors du rafraichissement de la page
        // les deux textes étaient à 0, j'ai mis ici pour que le update soit appelé et vérifie les valeurs
    }
}

class UpdateSynchronize extends Observer{
    constructor(model1, model2){
        super();
        this.model1 = model1;
        this.model2 = model2;
    }

    update(observable, object){
        if(observable == this.model1){
            this.model2.set(ModelInteger.Max - this.model1.getI());
        }
        else if(observable == this.model2){
            this.model1.set(ModelInteger.Max - this.model2.getI());
        }
    }
}
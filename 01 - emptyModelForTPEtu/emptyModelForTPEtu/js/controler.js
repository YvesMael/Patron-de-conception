class Mediator{
    constructor(model, modelActivate, view){
        this.model = model;
        this.modelActivate = modelActivate;
        this.view = view;
    }

    mediate(){
        if(this.modelActivate.state){
            console.log("desativation des boutons");
            this.view.textField.disabled = true;
            this.view.plusButton.disabled = true;
            this.view.moinsButton.disabled = true;
        }
        else{
            console.log("activation des boutons");
            this.view.textField.disabled = false;
            this.view.plusButton.disabled = false;
            this.view.moinsButton.disabled = false;

            if(this.model.i >= ModelInteger.Max){
                this.view.plusButton.disabled = true;
            }
            else{
                this.view.plusButton.disabled = false;
            }
            if(this.model.i <= ModelInteger.Min){
                this.view.moinsButton.disabled = true;
            }
            else{
                this.view.moinsButton.disabled = false;
            }
        }
    }
}

// class Update
class UpdateTxt extends Observer{
    constructor(view){
        super();
        this.view = view;
    }

    update(observable, object){
        console.log(observable.i);
        this.view.textField.value = observable.i;
    }
}

// Pour gerer le disable et enable des boutons plus et moins
// 1er proposition : ajouter dans le updateTxt des vérifs de la valeur et agir en conséquence
// 2eme proposition : Créer une autre classe (observateur) qui observera le model et agira sur la vue en consequence

class UpdateButtonsState extends Observer{
    constructor(view, mediator){
        super();
        this.view = view;
        this.mediator = mediator;
    }

    update(observable, object){
        this.mediator.mediate();
    }
}

class PrintConsole extends Observer{
    constructor(){
        super();
        // this.state = true;
    }

    update(observable, object){
        console.log(observable.i);
    }
}

class UpdateCheckBox extends Observer{
    constructor(view, mediator){
        super();
        this.view = view;
        this.mediator = mediator;
    }

    update(observable, object){
        this.mediator.mediate();
    }
}

class Controler {

  constructor(model, modelActivate){

    this.view = new View();
    this.model = model;
    this.modelActivate = modelActivate;

    //  action

    let actionPlus = (e) => {
        console.log("actionPlus");
        this.model.plus();
    }

    let actionMoins = (e) => {
        console.log("actionMoins");
        this.model.moins();
    }

    let verifOnInput = (e) => {
        this.model.set(parseInt(this.view.textField.value));
    }

    let actionActivate = (e) => {
        this.modelActivate.set(e.target.checked? true:false);
    }

    this.view.plusButton.addEventListener('click', actionPlus);
    this.view.moinsButton.addEventListener('click', actionMoins);
    this.view.textField.addEventListener('change', verifOnInput);
    this.view.activation.addEventListener('change', actionActivate);

    // update
    // let updateConsole = new PrintConsole();
    // model.addObserver(updateConsole);

    let mediator = new Mediator(this.model, this.modelActivate, this.view);

    let updateText = new UpdateTxt(this.view);
    let updateButtons = new UpdateButtonsState(this.view, mediator);
    let updateCheckBox = new UpdateCheckBox(this.view, mediator);

    this.model.addObserver(updateText);
    this.model.addObserver(updateButtons);
    this.modelActivate.addObserver(updateCheckBox);

    
    
    this.model.plus();

    
    // model.moins();

  }
}

class GlobalControler {
    constructor(){
        this.view = new GlobalView();
    }
}

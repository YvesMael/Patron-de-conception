
class View {
  static counter = 0;

  constructor(){
    View.counter++;
    let innerHTML = `
      <div class="main">
        <div class="activation">
          <label for="activation${View.counter}">Desactiver</label>
          <input type="checkbox" name="activation${View.counter}" id="activation${View.counter}">
        </div>
        <div class="boutons">
          <button id="plusButton${View.counter}">+</button>
          <button id="moinsButton${View.counter}">-</button>
        </div>
        <input type="text" name="valeurObservable" id="valeurObservable${View.counter}">
      </div>    
    `;

    // this.div = document.createElement('div');
    //this.div.appendChild(this...);

    let nodeParent = document.querySelector('#outer');
    nodeParent.insertAdjacentHTML('beforeend', innerHTML);
    
    // recup les éléments qui interagissent avec le controlleur
    this.plusButton = document.getElementById(`plusButton${View.counter}`);
    this.moinsButton = document.getElementById(`moinsButton${View.counter}`);
    this.textField = document.querySelector(`#valeurObservable${View.counter}`);
    this.activation = document.getElementById(`activation${View.counter}`);

    // initialisation des éléments
    // this.textField.value = 0;

  }
}

class GlobalView{
  constructor(){
    let menu = `
      <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <ul>
          <li><a class="nav-link" href="#" class="home">Home</a></li>
          <li id="first-model">
            <a class="nav-link" href="#">First Model</a>
            <ul>
              <li><a class="nav-link" href="#">Plus Button</a></li>
              <li><a class="nav-link" href="#">Minus Button</a></li>
            </ul>
          </li>
          <li id="second-model">
            <a class="nav-link" href="#">Second Model</a>
            <ul>
              <li><a class="nav-link" href="#">Plus Button</a></li>
              <li><a class="nav-link" href="#">Minus Button</a></li>
            </ul>
          </li>
        </ul>
      </nav>
    `;

    this.first_model = document.getElementById('first-model');
    this.second_model = document.getElementById('second-model');

    let noeudParent = document.querySelector('#outer');
    noeudParent.insertAdjacentHTML("beforeend", menu);
  }
}




// define the dictionary
$.i18n().load( {
    'fr' : {
      'key' : 'value',
    },
    'en': {
    }
})

// set the locale
$.i18n( {
    locale: 'en'
    //locale : navigator.language
} );



let model1 = new ModelInteger();
let model2 = new ModelInteger();

// let controler = new Controler(model1);
let globalControler = new GlobalControler();
let superControler = new superController(model1, model2);
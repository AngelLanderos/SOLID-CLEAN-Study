(()=>{

    //* Aplicar el principio de responsabilidad única
    //* Priorizar la composición frente a la herencia

    type HtmlType = 'input'|'select'|'textarea'|'radio';
   
    class HtmlElement {
        constructor(
            public id: string,
            public type: HtmlType,
        ) {}
    }

    class InputAttributes{
        constructor(
            public value: string,
            public placeholder: string,
        ) {}
    }

    class InputEvents{

        constructor(){}

        setFocus() {};
        getValue() {};
        isActive() {};
        removeValue() {};
    }


    //? Idea para la nueva clase InputElement

    class InputElement {
        public htmlElement  : HtmlElement;
        public attributes   : InputAttributes;
        public events       : InputEvents;

        constructor(value: string, placeholder: string, id: string ){
            this.events = new InputEvents();
            this.attributes = new InputAttributes(value,placeholder);
            this.htmlElement = new HtmlElement(id, 'input');
        }
    }

    const nameField = new InputElement('Fernando', 'Enter first name', 'txtName');

    // console.log({ nameField });
    console.log(nameField);

    //Correcto
    const createProduct = () => {}
    const updateProduct = () => {}
    const deleteProduct = () => {}

    const createUser = () => {}
    const updateUser = () => {}
    const deleteUser = () => {}
    
})()
(() => { //Funcion anonima autoinvocada
    //Sin respetar el principio de responsabilidad uníca 
    type Gender = 'M'|'F';

    class Person{
        constructor(
            public name: string,
            public gender: Gender,
            public birthdate: Date
        ){}
    }

    const person = new Person('Angel','M',new Date('2002-02-03'));
    console.log(person);

    class User extends Person {
        public lastAccess: Date;
        constructor(
            public email: string,
            public role: string,
            name: string,
            gender: Gender,
            birthdate: Date
        ){
            super(name, gender, birthdate)
            this.lastAccess = new Date();
        }

        checkCredentials(){
            return true;
        }
    }

    class UserSettings extends User {
        constructor(
            public workingDirectory: string,
            public lastOpenFolder  : string,
            email                  : string,
            role                   : string,
            gender                 : Gender,
            name                   : string,
            birthdate              : Date
        ){
            super(email, role, name, gender, birthdate);
        }
    }

    const newUserSettings = new UserSettings(
         '/home',
         '/desktop',
         'angel@google.com',
         'Admin',
         'M',
         'Angel Landeros',
         new Date('2002-02-03')
    );

    console.log(newUserSettings);

})()
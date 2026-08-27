(() => { //Funcion anonima autoinvocada

    //No aplicando el principio de responsablidad única
    type Gender = 'M'|'F';

    interface PersonProps {
        name:       string;
        gender:     Gender;
        birthdate:  Date;
    }

    class Person{
        public name:        string;
        public gender:      Gender;
        public birthdate:   Date 

        constructor({name ,gender,birthdate}: PersonProps){
            this.birthdate  = birthdate;
            this.gender     = gender;
            this.name       = name;
        }
    }


    interface UserProps {
        email: string;
        role: string;
        name: string;
        gender: Gender;
        birthdate: Date
    }

    class User extends Person {
        public lastAccess   : Date;
        public email        : string;
        public role         : string;

        constructor({email, role, name, gender, birthdate}: UserProps){
            super({name, gender, birthdate}); //Constructor de la superclase
            this.email      = email;
            this.role       = role;
            this.lastAccess = new Date();
        }

        checkCredentials(){
            return true;
        }
    }

    interface UserSettingsProps {
        workingDirectory: string,
        lastOpenFolder  : string,
        email           : string,
        role            : string,
        gender          : Gender,
        name            : string,
        birthdate       : Date
    }

    class UserSettings extends User {
        public workingDirectory: string;
        public lastOpenFolder  : string;

        constructor( {workingDirectory, lastOpenFolder, email, role, gender, name , birthdate} : UserSettingsProps){
            super({email, role, name, gender, birthdate});
            this.workingDirectory = workingDirectory;
            this.lastOpenFolder   = lastOpenFolder;
        }
    }

    const newUserSettings = new UserSettings({
         workingDirectory: '/home',
         lastOpenFolder: '/desktop',
         email: 'angel@google.com',
         role: 'Admin',
         gender: 'M',
         name: 'Angel Landeros',
         birthdate: new Date('2002-02-03')
    });

    console.log(newUserSettings);

})()
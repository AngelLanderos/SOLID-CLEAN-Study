(() => { //Funcion anonima autoinvocada

    //Aplicando el principio de responsablidad única
    //Prorizar la composicion frente a la herencia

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
    }

    class User {
        public email        : string;
        public lastAccess   : Date;
        public role         : string;

        constructor({email, role}: UserProps){
            
            this.email      = email;
            this.role       = role;
            this.lastAccess = new Date();
        }

        checkCredentials(){
            return true;
        }
    }

    interface SettingsProps {
        workingDirectory: string,
        lastOpenFolder  : string
    }

    class Settings {
        public workingDirectory: string;
        public lastOpenFolder  : string;

        constructor( {workingDirectory, lastOpenFolder} : SettingsProps){
            this.workingDirectory = workingDirectory;
            this.lastOpenFolder   = lastOpenFolder;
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

    class UserSetting {
        public person   : Person;
        public user     : User;
        public settings : Settings;

        constructor({gender,name,birthdate,
                    email,role,
                    workingDirectory,lastOpenFolder}: UserSettingsProps){

            this.person = new Person({gender,name,birthdate});
            this.user = new User({email,role});
            this.settings = new Settings({workingDirectory,lastOpenFolder});
        }
    }

    const newUserSettings = new UserSetting({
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
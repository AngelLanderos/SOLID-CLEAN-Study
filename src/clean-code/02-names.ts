import { SendEmailOptions } from "../interfaces";

(() => {

    // arreglo de temperaturas celsius
    //!const arrayOfNums = [33.6, 12.34];
    const temperaturesCelsius = [33.6, 12.34];

    // Dirección ip del servidor
    //!const ip = '123.123.123.123';
    const serverIpAddress = '123.123.123.123';

    // Listado de usuarios
    //!const people = [{id: 1, email: 'fernando@google.com'},{ id: 2, email: 'juan@google.com' }, { id: 3, email: 'melissa@google.com' }];
    const usersInformation = [{id: 1, email: 'fernando@google.com'},{ id: 2, email: 'juan@google.com' }, { id: 3, email: 'melissa@google.com' }];

    // Listado de emails de los usuarios
    //!const emails = people.map( u => u.email );
    const userEmails = usersInformation.map( user => user.email );

    // Variables booleanas de un video juego
    //!const jump = false;
    const canJump = false;
    //!const run = true;
    const canRun = true;
    //!const noTieneItems = true;
    const hasItems = false;
    //!const loading = false;
    const isLoading = false;

    // Otros ejercicios
    // tiempo inicial
    //!const start = new Date().getTime();
    const startTime = new Date().getTime();
    //....
    // 3 doritos después
    //...
    // Tiempo al final
    //!const end = new Date().getTime() - start;
    const endTime = new Date().getTime() - startTime;


    // Funciones
    // Obtiene los libros
    // function book() {
    function getBooks() {
        throw new Error('Function not implemented.');
    }

    // obtiene libros desde un URL
    //! function BooksUrl( u: string) {
    function getBooksByURL( URL: string) {
        throw new Error('Function not implemented.');
    }
    
    // obtiene el área de un cuadrado basado en sus lados
    //! function areaCuadrado( s: number ) {
    function getSquareArea( side: number ) {
        throw new Error('Function not implemented.');
    }

    // imprime el trabajo
    //! function printJobIfJobIsActive() {
    function printJob() {
        throw new Error('Functio n not implemented.');
    }
    
    




})();



// function sendMail(toWhom: string, from: string, body: string, subject: string, apiKey: string): boolean{
//     return true;
// }

function sendMail({apiKey,body,from,subject,toWhom}: SendEmailOptions): boolean{
    console.log(apiKey,body,from,subject,toWhom)
    return true;
}


const emailOptions: SendEmailOptions = {
    apiKey: 'your-api-key',
    body: 'This is the email body.',
    from: 'sender@example.com',
    subject: 'Test Email',
    toWhom: 'recipient@example.com'
};

sendMail(emailOptions);


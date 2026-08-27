(() => {
    type receiver = 'toAdmins' | 'toClients'

    interface Product { 
        id:   number;
        name: string;
    }

    class MailerService {
        private masterEmail: string = 'angel@gmail.com'

        sendNotifications(emailList: string [], template: receiver ) {
            console.log(emailList,template);
            console.log('Enviando correo a los clientes');
        }
    }
    
    // Usualmente, esto es una clase para controlar la vista que es desplegada al usuario
    // Recuerden que podemos tener muchas vistas que realicen este mismo trabajo.
    class ProductBloc {
    
        private mailerService  : MailerService;
        private cartService    : CartBloc;

        constructor ( mailerService  : MailerService, cartService    : CartBloc) {
            this.mailerService = mailerService;
            this.cartService   = cartService;
        }

        loadProduct( id: number ) {
            // Realiza un proceso para obtener el producto y retornarlo
            console.log('Producto: ',{ id, name: 'OLED Tv' });
        }
    
        saveProduct( product: Product ) {
            // Realiza una petición para salvar en base de datos 
            console.log('Guardando en base de datos', product );
        }

        notifyClients(){
            this.mailerService.sendNotifications(['angel@gmail.com'],'toClients');
        }

        addProductToCart(){
            this.cartService.addToCart(123);
        }
    }

    class CartBloc {

        private itemInCart: Object[] = [];

        addToCart (productId: number){
            console.log('Agregando al carrito:',productId)
        }
    }

    const mailer = new MailerService();
    const cartBloc = new CartBloc();
    const productBloc = new ProductBloc(mailer,cartBloc);

    productBloc.loadProduct(10);
    productBloc.saveProduct({ id: 10, name: 'OLED TV' });
    mailer.sendNotifications([],'toAdmins');
    cartBloc.addToCart(10); 

})();
import { Controller, Post, Body, Inject } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'

@Controller('test')
export class OrderController {

 constructor(
  @Inject('PRODUCT_SERVICE') private productClient: ClientProxy
 ) {}

 @Post('create-product')
 createProduct(@Body() data) {
  return this.productClient.send('createProduct', data)
 }

 @Post('all-products')
 getProducts() {
  return this.productClient.send('getProducts', {})
 }

}
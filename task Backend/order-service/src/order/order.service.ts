import { Injectable, Inject } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import { v4 as uuid } from 'uuid'

@Injectable()
export class OrderService {

private orders: any[] = []

  constructor(
    @Inject('PRODUCT_SERVICE') private productClient: ClientProxy
  ) {}

  async create(data) {

    const product = await this.productClient
      .send('getProduct', data.productId)
      .toPromise()

    if (!product) {
      throw new Error('Product not found')
    }

    const order = {

      id: uuid(),
      product,
      quantity: data.quantity

    }

    this.orders.push(order)

    return order

  }

  getOrders() {
    return this.orders
  }

}
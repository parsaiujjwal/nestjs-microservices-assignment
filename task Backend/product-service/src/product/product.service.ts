import { Injectable } from '@nestjs/common'
import { v4 as uuid } from 'uuid'
import { Product } from './product.entity'

@Injectable()
export class ProductService {

  private products: Product[] = []

  create(data) {

    const product: Product = {
      id: uuid(),
      name: data.name,
      price: data.price,
      description: data.description
    }

    this.products.push(product)

    return product
  }

  findAll() {
    return this.products
  }

  findOne(id: string) {
    return this.products.find(p => p.id === id)
  }

  update(id: string, data) {

    const product = this.findOne(id)

    if (!product) return null

    product.name = data.name ?? product.name
    product.price = data.price ?? product.price
    product.description = data.description ?? product.description

    return product
  }

  remove(id: string) {

    this.products = this.products.filter(p => p.id !== id)

    return { message: "Product deleted" }

  }

}
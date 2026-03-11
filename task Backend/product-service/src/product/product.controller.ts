import { Controller } from '@nestjs/common'
import { MessagePattern } from '@nestjs/microservices'
import { ProductService } from './product.service'

@Controller()
export class ProductController {

  constructor(private readonly productService: ProductService) {}

  @MessagePattern('createProduct')
  create(data) {
    return this.productService.create(data)
  }

  @MessagePattern('getProducts')
  findAll() {
    return this.productService.findAll()
  }

  @MessagePattern('getProduct')
  findOne(id: string) {
    return this.productService.findOne(id)
  }

}
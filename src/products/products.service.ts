import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { Category } from '../entities/category.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private repo: Repository<Product>,
    @InjectRepository(Category)
    private categoryRepo: Repository<Category>,
  ) {}

  async create(dto: CreateProductDto) {
    if (!dto.name || !dto.price || dto.categoryId === undefined) {
      throw new Error('Name, price, and categoryId are required');
    }
    const category = await this.categoryRepo.findOneBy({ id: dto.categoryId });
    if (!category) {
      throw new Error('Category not found');
    }
    const product = this.repo.create();
    product.name = dto.name;
    product.price = dto.price;
    product.stock = dto.stock || 0;
    product.category = category;
    return this.repo.save(product);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id });
  }

  async update(id: number, dto: UpdateProductDto) {
    return await this.repo.update(id, dto);
  }

  async remove(id: number) {
    return await this.repo.delete(id);
  }
}

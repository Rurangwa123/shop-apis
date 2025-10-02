import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from '../entities/cart.entity';
import { User } from '../entities/user.entity';
import { Product } from '../entities/product.entity';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart) private repo: Repository<Cart>,
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
  ) {}

  async addItem(dto: AddItemDto) {
    const user = await this.userRepo.findOneBy({ id: dto.userId });
    const product = await this.productRepo.findOneBy({ id: dto.productId });
    if (!user || !product) {
      throw new Error('User or Product not found');
    }
    const item = this.repo.create();
    item.user = user;
    item.product = product;
    item.quantity = dto.quantity;
    return this.repo.save(item);
  }

  findAll() {
    return this.repo.find();
  }

  findByUser(userId: number) {
    return this.repo.find({ where: { user: { id: userId } } });
  }

  async update(id: number, dto: UpdateItemDto) {
    return await this.repo.update(id, { quantity: dto.quantity });
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private repo: Repository<User>,
  ) {}

  async create(dto: CreateUserDto) {
    if (!dto.name || !dto.email || !dto.password) {
      throw new Error('Name, email, and password are required');
    }
    const user = this.repo.create(dto);
    return await this.repo.save(user);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id });
  }

  update(id: number, dto: UpdateUserDto) {
    return this.repo.update(id, dto);
  }

  async remove(id: number) {
    return await this.repo.delete(id);
  }
}

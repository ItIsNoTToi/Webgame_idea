import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 100 })
  first!: string;

  @Column({ type: 'varchar', length: 100 })
  last!: string;

  @Column({ type: 'boolean', default: true })
  isActive!: boolean;
}

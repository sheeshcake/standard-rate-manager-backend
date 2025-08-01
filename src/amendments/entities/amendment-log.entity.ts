import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { AmendmentAction } from '../../common/enums';
import { Amendment } from './amendment.entity';

@Entity('amendment_logs')
export class AmendmentLog {
  @ApiProperty({
    description: 'Unique identifier for the log entry',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'ID of the amendment this log entry belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @Column({ name: 'amendment_id', type: 'uuid', nullable: false })
  amendmentId: string;

  @ApiProperty({
    description: 'Action performed on the amendment',
    enum: AmendmentAction,
    example: AmendmentAction.CREATE,
  })
  @Column({
    name: 'action',
    type: 'enum',
    enum: AmendmentAction,
    nullable: false,
  })
  action: AmendmentAction;

  @ApiProperty({
    description: 'ID of user who performed this action',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @Column({ name: 'user_id', type: 'uuid', nullable: false })
  userId: string;

  @ApiProperty({
    description: 'Timestamp when action was performed',
    readOnly: true,
  })
  @CreateDateColumn({ name: 'timestamp' })
  timestamp: Date;

  @ManyToOne(() => Amendment, (amendment) => amendment.logs, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'amendment_id' })
  amendment: Amendment;
}

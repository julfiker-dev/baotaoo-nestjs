import { Model } from 'sequelize-typescript';
import { User } from './user.model';
export declare class UserSession extends Model {
    id: number;
    user_id: number;
    user?: User;
    token_hash: string;
    expires_at: Date;
    created_at: Date;
    updated_at: Date;
}

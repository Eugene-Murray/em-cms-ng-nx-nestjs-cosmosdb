import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';
import { PersistedPassword } from '../../shared/db-entities/user.entity';


@Injectable()
export class PasswordService {
  private PASSWORD_LENGTH = 256;
  private SALT_LENGTH = 64;
  private ITERATIONS = 10000;
  private DIGEST = 'sha256';
  private BYTE_TO_STRING_ENCODING: BufferEncoding = 'hex'; // this could be base64, for instance


  /**
   * Generates a PersistedPassword given the password provided by the user.
   * This should be called when creating a user or redefining the password
   */
  async generateHashPassword(password: string): Promise<PersistedPassword> {
    return new Promise<PersistedPassword>((accept, reject) => {
      const salt = crypto
        .randomBytes(this.SALT_LENGTH)
        .toString(this.BYTE_TO_STRING_ENCODING);
      crypto.pbkdf2(
        password,
        salt,
        this.ITERATIONS,
        this.PASSWORD_LENGTH,
        this.DIGEST,
        (error, hash) => {
          if (error) {
            return reject(error);
          }

          accept({
            salt,
            hash: hash.toString(this.BYTE_TO_STRING_ENCODING),
            iterations: this.ITERATIONS,
          });
        },
      );
    });
  }

  /**
   * Verifies the attempted password against the password information saved in
   * the database. This should be called when
   * the user tries to log in.
   */
  async verifyPassword(
    persistedPassword: PersistedPassword,
    passwordAttempt: string,
  ): Promise<boolean> {
    return new Promise<boolean>((accept, reject) => {
      crypto.pbkdf2(
        passwordAttempt,
        persistedPassword.salt,
        persistedPassword.iterations,
        this.PASSWORD_LENGTH,
        this.DIGEST,
        (error, hash) => {
          if (error) {
            return reject(error);
          }

          accept(
            persistedPassword.hash ===
              hash.toString(this.BYTE_TO_STRING_ENCODING),
          );
        },
      );
    });
  }
}

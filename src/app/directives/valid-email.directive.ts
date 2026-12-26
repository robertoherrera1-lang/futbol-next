
import { Directive, forwardRef } from '@angular/core';
import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator
} from '@angular/forms';

@Directive({
  selector: '[appValidEmail]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => ValidEmailDirective),
      multi: true
    }
  ]
})
export class ValidEmailDirective implements Validator {

  validate(control: AbstractControl): ValidationErrors | null {
    const value = String(control.value || '').trim();

    if (!value) {
      return null;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    return emailPattern.test(value)
      ? null
      : { invalidEmail: true };
  }
}

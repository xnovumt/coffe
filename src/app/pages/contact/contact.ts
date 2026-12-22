import { Component, signal, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ContactService } from '../../services/contact.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {
  private readonly contactService = inject(ContactService);
  readonly i18n = inject(LanguageService);

  readonly submitting = signal(false);
  readonly formSubmitted = signal(false);
  readonly demoModeNotice = signal(false);
  readonly submitError = signal<string | null>(null);
  name = '';
  email = '';
  message = '';

  onSubmit(form: NgForm): void {
    if (form.invalid || this.submitting()) return;

    const payload = {
      name: this.name.trim(),
      email: this.email.trim(),
      message: this.message.trim()
    };

    if (!payload.name || !payload.email || !payload.message) return;

    this.submitting.set(true);
    this.submitError.set(null);
    this.demoModeNotice.set(false);

    this.contactService.sendMessage(payload).subscribe({
      next: (res) => {
        this.formSubmitted.set(true);
        this.demoModeNotice.set(!res.delivered);
        form.resetForm();
        this.submitting.set(false);
        setTimeout(() => {
          this.formSubmitted.set(false);
        }, 6000);
      },
      error: () => {
        this.submitError.set(this.i18n.t('contact.error'));
        this.submitting.set(false);
      }
    });
  }
}

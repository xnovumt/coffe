import { Component, HostListener, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { LanguageService } from '../../services/language.service';

export interface StoryChapter {
  id: string;
  code: string;
  duration: string;
  location: string;
  posterUrl: string;
  videoUrl: string;
  titleKey: string;
  tagKey: string;
  descKey: string;
  noteKey: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: '430-nombres',
    code: 'CAP. 01',
    duration: '01:45',
    location: 'Mariquita, Tolima',
    posterUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '',
    titleKey: 'about.ch1.title',
    tagKey: 'about.ch1.tag',
    descKey: 'about.ch1.desc',
    noteKey: 'about.ch1.note'
  },
  {
    id: 'oficio-montana',
    code: 'CAP. 02',
    duration: '03:20',
    location: 'Montañas del Tolima',
    posterUrl: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80',
    videoUrl: '',
    titleKey: 'about.ch2.title',
    tagKey: 'about.ch2.tag',
    descKey: 'about.ch2.desc',
    noteKey: 'about.ch2.note'
  },
  {
    id: 'tueste-paciencia',
    code: 'CAP. 03',
    duration: '02:15',
    location: 'Sala de tueste',
    posterUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    videoUrl: '',
    titleKey: 'about.ch3.title',
    tagKey: 'about.ch3.tag',
    descKey: 'about.ch3.desc',
    noteKey: 'about.ch3.note'
  },
  {
    id: 'mesa-sin-prisa',
    code: 'CAP. 04',
    duration: '01:50',
    location: 'Barra Coloquial',
    posterUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80',
    videoUrl: '',
    titleKey: 'about.ch4.title',
    tagKey: 'about.ch4.tag',
    descKey: 'about.ch4.desc',
    noteKey: 'about.ch4.note'
  }
];

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {
  readonly i18n = inject(LanguageService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly chapters = STORY_CHAPTERS;
  readonly featuredChapter = STORY_CHAPTERS[0];
  readonly secondaryChapters = STORY_CHAPTERS.slice(1);
  readonly activeChapter = signal<StoryChapter | null>(null);

  openChapter(chapter: StoryChapter): void {
    this.activeChapter.set(chapter);
  }

  closeChapter(): void {
    this.activeChapter.set(null);
  }

  isDirectVideo(url: string): boolean {
    if (!url) return false;
    return /\.(mp4|webm)(\?.*)?$/i.test(url.trim());
  }

  embedUrl(url: string): SafeResourceUrl | null {
    const trimmed = url.trim();
    if (!/^https:\/\/(www\.youtube(-nocookie)?\.com\/embed\/|player\.vimeo\.com\/video\/)/i.test(trimmed)) {
      return null;
    }
    return this.sanitizer.bypassSecurityTrustResourceUrl(trimmed);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.activeChapter()) {
      this.closeChapter();
    }
  }
}

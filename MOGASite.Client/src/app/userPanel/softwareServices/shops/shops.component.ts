import { ChangeDetectorRef, Component } from '@angular/core';
import { LangTransService } from '../../../core/services/lang-trans.service';
import { PlansService } from '../../../core/services/plans.service';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-shops',
  standalone: true,
  imports: [
    TranslateModule,
    CommonModule,
    FooterComponent,
    NavbarComponent
  ],
  templateUrl: './shops.component.html',
  styleUrl: './shops.component.css'
})
export class ShopsComponent {
  currentLang!: any;
  plans!: any;
  category!:any;
  constructor(private lang: LangTransService, private plansService: PlansService, private cdr: ChangeDetectorRef , private activ : ActivatedRoute) {
    window.scrollTo(0, 0);
    this.activ.paramMap.subscribe(params => {
      this.category = params.get('category') || 'online-shops';
      console.log('Category:', this.category);
    });
    this.currentLang = localStorage.getItem('language') || 'en';
    this.lang.currentLang.subscribe((lang: string) => {
      this.currentLang = lang;
    });
  }
  ngOnInit() {
    this.getAllPlans();
  }
  filteredPlans: any[] = [];
  getAllPlans(): void {
    this.plansService.getPlans().subscribe(
      (data: any) => {
        this.plans = data
          .map((plan: any) => {
            const afterDiscount = Math.round(plan.price + (plan.price * 0.35));
            return {
              ...plan,
              hostingProperties: plan.hosting_Properties || [],
              afterDiscount: afterDiscount
            };
          })
          .sort((a: any, b: any) => a.price - b.price);
        console.log('Mapped and Sorted Plans:', this.plans);
        this.filterPlans();
      },
      (error) => {
        console.error('Error retrieving plans:', error);
        this.filteredPlans = [];
      }
    );
  }

  filterPlans(): void {
    const categoryMap: { [key: string]: string } = {
      'web-development': 'Web',
      'hosting': 'Hosting',
      'digital-marketing': 'digitalMarketing',
      'online-shops': 'onlineShop'
    };
    const dataCategory = categoryMap[this.category!];
    if (dataCategory) {
      this.filteredPlans = this.plans.filter((plan:any) => plan.category === dataCategory);
    } else {
      this.filteredPlans = [];
    }

    console.log('Filtered Plans:', this.filteredPlans);
  }
}

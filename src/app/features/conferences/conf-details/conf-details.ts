
import { Component, inject, input, numberAttribute, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfServices } from '../../../services/conf-services';
import { Conference } from '../../../models/conference';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conf-details',
  imports: [CommonModule],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails {
  actv!:number
  id=input.required({transform:numberAttribute}) //avec input devient sgnal pas variable
  confservice=inject(ConfServices)
  confD = signal<Conference | undefined>(undefined);
  //inject service with inject()
  acttiveRoute=inject(ActivatedRoute)
  constructor(private acvRoute:ActivatedRoute)//activated route un servic predefenie par angular pour recuperer les parametres 
{
console.log(acvRoute)
this.actv=this.acvRoute.snapshot.params['param']
console.log(this.actv)
console.log(this.id)
}}
//ngOnInit(){
 //   this.confD.set(this.confservice.getByiD(this.id()));

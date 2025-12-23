import { Component, OnInit } from '@angular/core';
import { Photos } from '../../Photos';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-apiclient',
  templateUrl: './apiclient.component.html',
  styleUrl: './apiclient.component.css'
})
export class ApiclientComponent implements OnInit {

  photos: Photos[] = [];
  constructor(private photoService: ApiService) {}
  ngOnInit(): void {
this.photoService.getAllPhotos().subscribe((data: Photos[]) => { 

   this.photos = data.slice(0, 20); }); } 
   }



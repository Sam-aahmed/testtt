//import { StringToBoolean } from "class-variance-authority/types";

export interface Products{
    sold: number;
   images: string;
   SubCategory : Cat[];
   ratingsQuantity:number;
   title : string;
   Slug : String;
   description : String;
   quantity : number;
   price : number;
   imageCover:string;
   category : Category;
   brand : Category;
   ratingsAverage : number;
   createdAt: string;
updatedAt: string;
_id: string;

}
 interface Cat{
 _id: string;
  name: string;
slug: string;
 Category : string;
 }
 interface Category{
     _id: string;
  name: string;
  slug: string;
  image :string;
 }
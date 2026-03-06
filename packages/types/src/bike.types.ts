export interface BikeBrand {
  id: string;
  name: string;
  logoUrl?: string | null;
  isFrench: boolean;
  website?: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
}

export interface BikeCategory {
  id: string;
  name: string;
  slug: string;
  icon?: string | null;
  description?: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
}

export interface Bike {
  id: string;
  name: string;
  slug: string;
  brandId: string;
  brand: BikeBrand;
  categoryId: string;
  category: BikeCategory;
  priceTTC: number;
  priceHT?: number | null;
  description?: string | null;
  shortDescription?: string | null;
  motorBrand?: string | null;
  motorPower?: number | null;
  batteryCapacity?: number | null;
  range?: number | null;
  weight?: number | null;
  frameSize: string[];
  imageUrl?: string | null;
  imageUrls: string[];
  isActive: boolean;
  isFeatured: boolean;
  isNew: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClientBike {
  id: string;
  clientId: string;
  bikeId: string;
  bike: Bike;
  customPrice?: number | null;
  isFeatured: boolean;
  sortOrder: number;
}

export interface CatalogBike extends Bike {
  customPrice?: number | null;
  isFeatured: boolean;
  displayPrice: number;
}

export interface CreateBikeDto {
  name: string;
  slug?: string;
  brandId: string;
  categoryId: string;
  priceTTC: number;
  priceHT?: number | null;
  description?: string | null;
  shortDescription?: string | null;
  motorBrand?: string | null;
  motorPower?: number | null;
  batteryCapacity?: number | null;
  range?: number | null;
  weight?: number | null;
  frameSize?: string[];
  imageUrl?: string | null;
  imageUrls?: string[];
  isActive?: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  sortOrder?: number;
}

export type UpdateBikeDto = Partial<CreateBikeDto>;

export interface CreateBrandDto {
  name: string;
  logoUrl?: string | null;
  isFrench?: boolean;
  website?: string | null;
  sortOrder?: number;
}

export interface CreateCategoryDto {
  name: string;
  slug?: string;
  icon?: string | null;
  description?: string | null;
  sortOrder?: number;
}

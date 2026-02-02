from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Newsletter Subscription Models
class NewsletterSubscription(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    language: str = "en"
    subscribed_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class NewsletterSubscriptionCreate(BaseModel):
    email: EmailStr
    language: str = "en"

# Product Inquiry Models
class ProductInquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    company: str
    email: EmailStr
    phone: Optional[str] = None
    product: str
    quantity: str
    message: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ProductInquiryCreate(BaseModel):
    name: str
    company: str
    email: EmailStr
    phone: Optional[str] = None
    product: str
    quantity: str
    message: Optional[str] = None

# Contact Form Models
class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    company: Optional[str] = None
    subject: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    subject: str
    message: str

# Product Data
PRODUCTS = [
    {
        "id": "ginger",
        "name": "Ginger",
        "name_id": "Jahe",
        "description": "Premium Indonesian ginger sourced from selected farms in West Java and Central Java. Processed under strict quality control to ensure export-grade quality with high gingerol content. Suitable for international markets including food processing, beverage manufacturing, and pharmaceutical applications.",
        "description_id": "Jahe premium Indonesia yang bersumber dari pertanian terpilih di Jawa Barat dan Jawa Tengah. Diproses dengan kontrol kualitas ketat untuk memastikan kualitas ekspor dengan kandungan gingerol tinggi. Cocok untuk pasar internasional termasuk pengolahan makanan, manufaktur minuman, dan aplikasi farmasi.",
        "image": "https://images.unsplash.com/photo-1726502191689-4bfdb907e81b?crop=entropy&cs=srgb&fm=jpg&q=85",
        "specifications": {
            "origin": "West Java, Central Java",
            "moisture": "≤10%",
            "form": "Fresh, Dried, Powder"
        }
    },
    {
        "id": "turmeric",
        "name": "Turmeric",
        "name_id": "Kunyit",
        "description": "High-curcumin Indonesian turmeric cultivated in the fertile volcanic soils of Java. Our turmeric is carefully harvested and processed to maintain its rich golden color and potent curcumin content. Export-grade quality suitable for food coloring, health supplements, and culinary applications worldwide.",
        "description_id": "Kunyit Indonesia dengan kandungan kurkumin tinggi yang dibudidayakan di tanah vulkanik subur Jawa. Kunyit kami dipanen dan diproses dengan hati-hati untuk mempertahankan warna emas yang kaya dan kandungan kurkumin yang tinggi. Kualitas ekspor cocok untuk pewarna makanan, suplemen kesehatan, dan aplikasi kuliner di seluruh dunia.",
        "image": "https://images.unsplash.com/photo-1689163351112-588662289d85?crop=entropy&cs=srgb&fm=jpg&q=85",
        "specifications": {
            "origin": "East Java, Central Java",
            "moisture": "≤10%",
            "form": "Fresh, Dried, Powder"
        }
    },
    {
        "id": "galangal",
        "name": "Galangal",
        "name_id": "Lengkuas",
        "description": "Aromatic Indonesian galangal known for its distinctive citrusy and piney flavor profile. Sourced from traditional farming communities and processed to preserve its essential oils and aromatic compounds. Export-grade quality ideal for Asian cuisine manufacturing and essential oil extraction.",
        "description_id": "Lengkuas Indonesia yang aromatik dikenal dengan profil rasa jeruk dan pinus yang khas. Bersumber dari komunitas petani tradisional dan diproses untuk mempertahankan minyak esensial dan senyawa aromatiknya. Kualitas ekspor ideal untuk manufaktur masakan Asia dan ekstraksi minyak esensial.",
        "image": "https://images.unsplash.com/photo-1666370182138-1943009fae51?crop=entropy&cs=srgb&fm=jpg&q=85",
        "specifications": {
            "origin": "West Java, Sumatra",
            "moisture": "≤10%",
            "form": "Fresh, Dried, Sliced"
        }
    },
    {
        "id": "black-pepper",
        "name": "Black Pepper",
        "name_id": "Lada Hitam",
        "description": "Premium Lampung black pepper renowned globally for its bold, pungent flavor and high piperine content. Cultivated in the traditional pepper-growing regions of Lampung, Sumatra. Each batch undergoes rigorous quality inspection to ensure consistent export-grade quality for international spice traders and food manufacturers.",
        "description_id": "Lada hitam Lampung premium yang terkenal secara global karena rasa pedas dan kandungan piperin yang tinggi. Dibudidayakan di daerah penghasil lada tradisional Lampung, Sumatera. Setiap batch menjalani inspeksi kualitas ketat untuk memastikan kualitas ekspor yang konsisten untuk pedagang rempah internasional dan produsen makanan.",
        "image": "https://images.unsplash.com/photo-1649951806971-ad0e00408773?crop=entropy&cs=srgb&fm=jpg&q=85",
        "specifications": {
            "origin": "Lampung, Sumatra",
            "moisture": "≤12%",
            "form": "Whole, Cracked, Ground"
        }
    },
    {
        "id": "coriander",
        "name": "Coriander",
        "name_id": "Ketumbar",
        "description": "Indonesian coriander seeds with a warm, nutty, and slightly citrus aroma. Sourced from selected agricultural regions and processed under controlled conditions to preserve flavor integrity. Export-grade quality suitable for spice blending, essential oil production, and food manufacturing applications.",
        "description_id": "Biji ketumbar Indonesia dengan aroma hangat, kacang, dan sedikit jeruk. Bersumber dari daerah pertanian terpilih dan diproses dalam kondisi terkontrol untuk menjaga integritas rasa. Kualitas ekspor cocok untuk pencampuran rempah, produksi minyak esensial, dan aplikasi manufaktur makanan.",
        "image": "https://images.unsplash.com/photo-1646980720696-5520b992c129?crop=entropy&cs=srgb&fm=jpg&q=85",
        "specifications": {
            "origin": "Central Java, East Java",
            "moisture": "≤9%",
            "form": "Whole Seeds, Ground"
        }
    }
]

# Routes
@api_router.get("/")
async def root():
    return {"message": "Hafizrecipe API - Indonesian Spice Export"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks

# Products API
@api_router.get("/products")
async def get_products():
    return {"products": PRODUCTS}

@api_router.get("/products/{product_id}")
async def get_product(product_id: str):
    for product in PRODUCTS:
        if product["id"] == product_id:
            return product
    raise HTTPException(status_code=404, detail="Product not found")

# Newsletter Subscription API
@api_router.post("/newsletter/subscribe", response_model=NewsletterSubscription)
async def subscribe_newsletter(input: NewsletterSubscriptionCreate):
    # Check if email already exists
    existing = await db.newsletter_subscriptions.find_one({"email": input.email}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Email already subscribed")
    
    subscription = NewsletterSubscription(**input.model_dump())
    doc = subscription.model_dump()
    doc['subscribed_at'] = doc['subscribed_at'].isoformat()
    await db.newsletter_subscriptions.insert_one(doc)
    return subscription

@api_router.get("/newsletter/subscriptions", response_model=List[NewsletterSubscription])
async def get_newsletter_subscriptions():
    subscriptions = await db.newsletter_subscriptions.find({}, {"_id": 0}).to_list(1000)
    for sub in subscriptions:
        if isinstance(sub['subscribed_at'], str):
            sub['subscribed_at'] = datetime.fromisoformat(sub['subscribed_at'])
    return subscriptions

# Product Inquiry API
@api_router.post("/inquiry", response_model=ProductInquiry)
async def create_inquiry(input: ProductInquiryCreate):
    inquiry = ProductInquiry(**input.model_dump())
    doc = inquiry.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.product_inquiries.insert_one(doc)
    return inquiry

@api_router.get("/inquiries", response_model=List[ProductInquiry])
async def get_inquiries():
    inquiries = await db.product_inquiries.find({}, {"_id": 0}).to_list(1000)
    for inq in inquiries:
        if isinstance(inq['created_at'], str):
            inq['created_at'] = datetime.fromisoformat(inq['created_at'])
    return inquiries

# Contact Form API
@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):
    message = ContactMessage(**input.model_dump())
    doc = message.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_messages.insert_one(doc)
    return message

@api_router.get("/contact/messages", response_model=List[ContactMessage])
async def get_contact_messages():
    messages = await db.contact_messages.find({}, {"_id": 0}).to_list(1000)
    for msg in messages:
        if isinstance(msg['created_at'], str):
            msg['created_at'] = datetime.fromisoformat(msg['created_at'])
    return messages

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

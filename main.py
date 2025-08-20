import pickle
import numpy as np
import pandas as pd
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.staticfiles import StaticFiles
from starlette.responses import FileResponse

app = FastAPI()

# Mount the static directory to serve frontend files
app.mount("/static", StaticFiles(directory="static"), name="static")

# Load the trained model
with open("finalized_model.sav", "rb") as f:
    model = pickle.load(f)

class HouseData(BaseModel):
    bathrooms: int
    property_age: int
    property_size: int
    totalFloor: int
    facing: str
    furnishing: str
    locality: str
    parking: str
    waterSupply: str
    amenities: int

@app.get("/")
def read_root():
    return FileResponse('static/index.html')

@app.post("/predict")
def predict_price(data: HouseData):
    facing_list = ['facingDesc_East', 'facingDesc_West', 'facingDesc_North', 'facingDesc_North-East', 'facingDesc_South', "facingDesc_Don't Know", 'facingDesc_South-East', 'facingDesc_North-West', 'facingDesc_South-West']
    furnish_list = ['furnishing_Semi', 'furnishing_Unfurnished', 'furnishing_Full']
    locality_list = ['locality_Kondapur', 'locality_Kukatpally', 'locality_Gachibowli', 'locality_Miyapur', 'locality_Manikonda', 'locality_Nizampet', 'locality_Madhapur', 'locality_Hafeezpet', 'locality_Chanda Nagar', 'locality_Serilingampally', 'locality_Pragathi Nagar', 'locality_Banjara Hills', 'locality_Kothaguda', 'locality_Begumpet', 'locality_Kokapet', 'locality_Narsingi', 'locality_Attapur', 'locality_Madinaguda', 'locality_Shaikpet', 'locality_Ramachandra Puram', 'locality_Puppalguda', 'locality_Bachupally', 'locality_Toli Chowki', 'locality_Bandlaguda Jagir', 'locality_Nagole', 'locality_Nanakaramguda', 'locality_Puppalaguda', 'locality_Borabanda', 'locality_Mehdipatnam', 'locality_Manikonda Jagir', 'locality_Gajularamaram', 'locality_Boduppal', 'locality_Kothapet', 'locality_Uppal', 'locality_Hyderabad', 'locality_Nanakramguda', 'locality_Jubilee Hills', 'locality_Moosapet', 'locality_Saroornagar', 'locality_Hitec City', 'locality_Alwal', 'locality_Vanasthalipuram', 'locality_Pocharam', 'locality_Peerzadiguda', 'locality_Moti Nagar', 'locality_Tellapur', 'locality_Sainikpuri', 'locality_Kapra', 'locality_Beeramguda', 'locality_Nallagandla', 'locality_Somajiguda', 'locality_Amberpet', 'locality_Secunderabad', 'locality_West Marredpally', 'locality_Himayatnagar', 'locality_Malkajgiri', 'locality_Gopanpally', 'locality_Kavadiguda', 'locality_Nacharam', 'locality_Yousufguda', 'locality_Dilsukhnagar', 'locality_Kompally', 'locality_Old Bowenpally', 'locality_Ameerpet', 'locality_Gopanapalli', 'locality_Ameenpur', 'locality_New Nallakunta', 'locality_Adibatla', 'locality_Whitefields', 'locality_Nagaram', 'locality_Upparpally', 'locality_LB Nagar', 'locality_Moula Ali', 'locality_Lingampally']
    parking_list = ['parking_BOTH', 'parking_TWO_WHEELER', 'parking_FOUR_WHEELER', 'parking_NONE']
    water_supply_list = ['waterSupply_CORP_BORE', 'waterSupply_CORPORATION', 'waterSupply_BOREWELL']

    # One-hot encode categorical features
    facing_cols = np.where(pd.Series(facing_list) == data.facing.strip(), True, False)
    furnishing_cols = np.where(pd.Series(furnish_list) == data.furnishing.strip(), True, False)
    locality_cols = np.where(pd.Series(locality_list) == data.locality.strip(), True, False)
    parking_cols = np.where(pd.Series(parking_list) == data.parking.strip(), True, False)
    water_supply_cols = np.where(pd.Series(water_supply_list) == data.waterSupply.strip(), True, False)

    # Combine all features
    input_data_list = [
        data.bathrooms, data.property_age, data.property_size, data.totalFloor
    ] + list(facing_cols) + list(furnishing_cols) + list(locality_cols) + list(parking_cols) + list(water_supply_cols) + [data.amenities]

    # Make prediction
    prediction = model.predict(np.array(input_data_list).reshape(1, -1))
    
    return {"predicted_price": round(prediction[0], 2)}

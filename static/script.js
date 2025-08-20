document.addEventListener('DOMContentLoaded', () => {
    const facingList = ['facingDesc_East', 'facingDesc_West', 'facingDesc_North', 'facingDesc_North-East', 'facingDesc_South', "facingDesc_Don't Know", 'facingDesc_South-East', 'facingDesc_North-West', 'facingDesc_South-West'];
    const furnishList = ['furnishing_Semi', 'furnishing_Unfurnished', 'furnishing_Full'];
    const localityList = ['locality_Kondapur', 'locality_Kukatpally', 'locality_Gachibowli', 'locality_Miyapur', 'locality_Manikonda', 'locality_Nizampet', 'locality_Madhapur', 'locality_Hafeezpet', 'locality_Chanda Nagar', 'locality_Serilingampally', 'locality_Pragathi Nagar', 'locality_Banjara Hills', 'locality_Kothaguda', 'locality_Begumpet', 'locality_Kokapet', 'locality_Narsingi', 'locality_Attapur', 'locality_Madinaguda', 'locality_Shaikpet', 'locality_Ramachandra Puram', 'locality_Puppalguda', 'locality_Bachupally', 'locality_Toli Chowki', 'locality_Bandlaguda Jagir', 'locality_Nagole', 'locality_Nanakaramguda', 'locality_Puppalaguda', 'locality_Borabanda', 'locality_Mehdipatnam', 'locality_Manikonda Jagir', 'locality_Gajularamaram', 'locality_Boduppal', 'locality_Kothapet', 'locality_Uppal', 'locality_Hyderabad', 'locality_Nanakramguda', 'locality_Jubilee Hills', 'locality_Moosapet', 'locality_Saroornagar', 'locality_Hitec City', 'locality_Alwal', 'locality_Vanasthalipuram', 'locality_Pocharam', 'locality_Peerzadiguda', 'locality_Moti Nagar', 'locality_Tellapur', 'locality_Sainikpuri', 'locality_Kapra', 'locality_Beeramguda', 'locality_Nallagandla', 'locality_Somajiguda', 'locality_Amberpet', 'locality_Secunderabad', 'locality_West Marredpally', 'locality_Himayatnagar', 'locality_Malkajgiri', 'locality_Gopanpally', 'locality_Kavadiguda', 'locality_Nacharam', 'locality_Yousufguda', 'locality_Dilsukhnagar', 'locality_Kompally', 'locality_Old Bowenpally', 'locality_Ameerpet', 'locality_Gopanapalli', 'locality_Ameenpur', 'locality_New Nallakunta', 'locality_Adibatla', 'locality_Whitefields', 'locality_Nagaram', 'locality_Upparpally', 'locality_LB Nagar', 'locality_Moula Ali', 'locality_Lingampally'];
    const parkingList = ['parking_BOTH', 'parking_TWO_WHEELER', 'parking_FOUR_WHEELER', 'parking_NONE'];
    const waterSupplyList = ['waterSupply_CORP_BORE', 'waterSupply_CORPORATION', 'waterSupply_BOREWELL'];
    const amenitiesList = ['swimmingPool', 'lift', 'gym', 'internet', 'AC', 'club', 'INTERCOM', 'servant', 'security'];

    function populateSelect(elementId, list) {
        const select = document.getElementById(elementId);
        list.forEach(item => {
            const option = document.createElement('option');
            option.value = item;
            option.textContent = item.split('_').slice(1).join(' ');
            select.appendChild(option);
        });
    }

    function populateCheckboxes(elementId, list) {
        const container = document.getElementById(elementId);
        list.forEach(item => {
            const itemContainer = document.createElement('div');
            itemContainer.classList.add('amenity-item');
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.id = item;
            checkbox.name = 'amenities';
            checkbox.value = item;
            const label = document.createElement('label');
            label.htmlFor = item;
            label.textContent = item;
            itemContainer.appendChild(checkbox);
            itemContainer.appendChild(label);
            container.appendChild(itemContainer);
        });
    }

    populateSelect('facing', facingList);
    populateSelect('furnishing', furnishList);
    populateSelect('locality', localityList);
    populateSelect('parking', parkingList);
    populateSelect('waterSupply', waterSupplyList);
    populateCheckboxes('amenities', amenitiesList);

    const form = document.getElementById('prediction-form');
    const resultDiv = document.getElementById('result');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const selectedAmenities = document.querySelectorAll('input[name="amenities"]:checked');
        const amenitiesCount = selectedAmenities.length;

        const formData = {
            bathrooms: parseInt(document.getElementById('bathrooms').value),
            property_age: parseInt(document.getElementById('property_age').value),
            property_size: parseInt(document.getElementById('property_size').value),
            totalFloor: parseInt(document.getElementById('totalFloor').value),
            facing: document.getElementById('facing').value,
            furnishing: document.getElementById('furnishing').value,
            locality: document.getElementById('locality').value,
            parking: document.getElementById('parking').value,
            waterSupply: document.getElementById('waterSupply').value,
            amenities: amenitiesCount
        };

        try {
            const response = await fetch('/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            resultDiv.textContent = `Predicted Price: ₹${result.predicted_price} Lakhs`;
            resultDiv.style.display = 'block';

        } catch (error) {
            resultDiv.textContent = `Error: ${error.message}`;
            resultDiv.style.color = 'red';
            resultDiv.style.display = 'block';
        }
    });
});

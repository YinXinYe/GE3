const { createApp } = Vue;

createApp({
    data() {
        return {
            form: {
                fullName: '',
                dob: '',
                gender: '',
                totalVisitors: null,
                children: null,
                accommodation: '',
                cardName: '',
                cardNumber: '',
                expDate: '',
                cvc: ''
            },
            errors: {
                fullName: '',
                dob: '',
                gender: '',
                places: '',
                totalVisitors: '',
                children: '',
                accommodation: '',
                cardName: '',
                cardNumber: '',
                expDate: '',
                cvc: ''
            },
            generalError: '',
            places: [],
            isLoadingPlaces: false,
            placesError: '',
            selectedPlaces: [],
            accommodationOptions: [
                'No accommodation needed',
                'Forest View Hotel',
                'Totoro Family Inn',
                'Witch Valley Guesthouse',
                'Luxury Ghibli Resort'
            ],
            showSummary: false
        }
    },
    mounted() {
        // As required, fetching places details from json file as soon as component mounts.
        this.loadPlaces();
    },
    methods: {
        async loadPlaces() {
            this.isLoadingPlaces = true;
            this.placesError = '';
            try {
                const response = await fetch('ghibli_park.json');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                this.places = await response.json();
            } catch (error) {
                this.placesError = 'Failed to load places from ghibli_park.json. Please ensure the file is available.';
                console.error('Error fetching places:', error);
            } finally {
                this.isLoadingPlaces = false;
            }
        },
        togglePlace(place) {
            // Check if already in array
            const index = this.selectedPlaces.findIndex(p => p.id === place.id);
            if (index === -1) {
                // Push if not present
                this.selectedPlaces.push(place);
            } else {
                // Remove if present
                this.selectedPlaces.splice(index, 1);
            }
        },
        isSelected(place) {
            return this.selectedPlaces.some(p => p.id === place.id);
        },
        clearErrors() {
            for (let key in this.errors) {
                this.errors[key] = '';
            }
            this.generalError = '';
            this.showSummary = false;
        },
        validateForm() {
            let isValid = true;
            
            // Validate Personal Details
            if (!this.form.fullName) { this.errors.fullName = 'Full name is required.'; isValid = false; }
            if (!this.form.dob) { this.errors.dob = 'Date of birth is required.'; isValid = false; }
            if (!this.form.gender) { this.errors.gender = 'Please select your gender.'; isValid = false; }

            // Validate Park Selection
            if (this.selectedPlaces.length === 0) { 
                this.errors.places = 'Please select at least one Ghibli Park place.'; 
                isValid = false; 
            }

            // Validate Visitor Details
            if (!this.form.totalVisitors || this.form.totalVisitors < 1) { 
                this.errors.totalVisitors = 'Total visitors is required and must be at least 1.'; 
                isValid = false; 
            }
            if (this.form.children === null || this.form.children === '' || this.form.children < 0) { 
                this.errors.children = 'Number of children is required and must be at least 0.'; 
                isValid = false; 
            }

            // Validate Accommodation
            if (!this.form.accommodation) { 
                this.errors.accommodation = 'Please select an accommodation option.'; 
                isValid = false; 
            }

            // Validate Payment Details
            if (!this.form.cardName) { this.errors.cardName = 'Name on card is required.'; isValid = false; }
            if (!this.form.cardNumber) { this.errors.cardNumber = 'Card number is required.'; isValid = false; }
            if (!this.form.expDate) { this.errors.expDate = 'Expiration date is required.'; isValid = false; }
            if (!this.form.cvc) { this.errors.cvc = 'CVC is required.'; isValid = false; }

            return isValid;
        },
        generateItinerary() {
            this.clearErrors();
            const isFormValid = this.validateForm();
            
            if (isFormValid) {
                this.showSummary = true;
                // Auto scroll down smoothly to summary
                setTimeout(() => {
                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                }, 100);
            } else {
                this.generalError = 'There are mandatory items pending to be filled. Please complete the required fields.';
            }
        },
        maskCardNumber(cardNumber) {
            if (!cardNumber) return '';
            const strNum = cardNumber.toString().replace(/\s+/g, '');
            if (strNum.length <= 4) return strNum;
            // Get last 4 digits and mask the rest
            const last4 = strNum.slice(-4);
            return `**** **** **** ${last4}`;
        }
    }
}).mount('#app');
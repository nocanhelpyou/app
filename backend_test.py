#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime

class HafizrecipeAPITester:
    def __init__(self, base_url="https://indo-spices.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        })

    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = requests.get(f"{self.base_url}/", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Message: {data.get('message', 'No message')}"
            self.log_test("API Root", success, details)
            return success
        except Exception as e:
            self.log_test("API Root", False, str(e))
            return False

    def test_get_products(self):
        """Test GET /products endpoint"""
        try:
            response = requests.get(f"{self.base_url}/products", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                products = data.get('products', [])
                expected_products = ['ginger', 'turmeric', 'galangal', 'black-pepper', 'coriander']
                
                if len(products) == 5:
                    product_ids = [p.get('id') for p in products]
                    if all(pid in product_ids for pid in expected_products):
                        details += f", Found all 5 expected products: {product_ids}"
                    else:
                        success = False
                        details += f", Missing products. Found: {product_ids}, Expected: {expected_products}"
                else:
                    success = False
                    details += f", Expected 5 products, got {len(products)}"
            
            self.log_test("GET Products", success, details)
            return success, response.json() if success else {}
        except Exception as e:
            self.log_test("GET Products", False, str(e))
            return False, {}

    def test_get_single_product(self, product_id="ginger"):
        """Test GET /products/{id} endpoint"""
        try:
            response = requests.get(f"{self.base_url}/products/{product_id}", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                required_fields = ['id', 'name', 'name_id', 'description', 'description_id', 'image', 'specifications']
                missing_fields = [field for field in required_fields if field not in data]
                if not missing_fields:
                    details += f", Product {product_id} has all required fields"
                else:
                    success = False
                    details += f", Missing fields: {missing_fields}"
            
            self.log_test(f"GET Product {product_id}", success, details)
            return success
        except Exception as e:
            self.log_test(f"GET Product {product_id}", False, str(e))
            return False

    def test_newsletter_subscription(self):
        """Test POST /newsletter/subscribe endpoint"""
        test_email = f"test_{datetime.now().strftime('%H%M%S')}@example.com"
        payload = {
            "email": test_email,
            "language": "en"
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/newsletter/subscribe", 
                json=payload, 
                timeout=10
            )
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                if data.get('email') == test_email:
                    details += f", Successfully subscribed {test_email}"
                else:
                    success = False
                    details += f", Email mismatch in response"
            
            self.log_test("Newsletter Subscription", success, details)
            return success
        except Exception as e:
            self.log_test("Newsletter Subscription", False, str(e))
            return False

    def test_product_inquiry(self):
        """Test POST /inquiry endpoint"""
        payload = {
            "name": "Test User",
            "company": "Test Company",
            "email": f"inquiry_{datetime.now().strftime('%H%M%S')}@example.com",
            "phone": "+1234567890",
            "product": "ginger",
            "quantity": "1-10 tons",
            "message": "Test inquiry message"
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/inquiry", 
                json=payload, 
                timeout=10
            )
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                required_fields = ['id', 'name', 'company', 'email', 'product', 'quantity', 'created_at']
                missing_fields = [field for field in required_fields if field not in data]
                if not missing_fields:
                    details += f", Inquiry created with ID: {data.get('id')}"
                else:
                    success = False
                    details += f", Missing fields in response: {missing_fields}"
            
            self.log_test("Product Inquiry", success, details)
            return success
        except Exception as e:
            self.log_test("Product Inquiry", False, str(e))
            return False

    def test_contact_form(self):
        """Test POST /contact endpoint"""
        payload = {
            "name": "Test Contact",
            "email": f"contact_{datetime.now().strftime('%H%M%S')}@example.com",
            "company": "Test Company",
            "subject": "Test Subject",
            "message": "Test contact message"
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/contact", 
                json=payload, 
                timeout=10
            )
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                required_fields = ['id', 'name', 'email', 'subject', 'message', 'created_at']
                missing_fields = [field for field in required_fields if field not in data]
                if not missing_fields:
                    details += f", Contact message created with ID: {data.get('id')}"
                else:
                    success = False
                    details += f", Missing fields in response: {missing_fields}"
            
            self.log_test("Contact Form", success, details)
            return success
        except Exception as e:
            self.log_test("Contact Form", False, str(e))
            return False

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting Hafizrecipe API Tests...")
        print(f"Testing against: {self.base_url}")
        print("=" * 50)
        
        # Test API availability first
        if not self.test_api_root():
            print("❌ API is not accessible. Stopping tests.")
            return False
        
        # Test products endpoints
        products_success, products_data = self.test_get_products()
        if products_success:
            # Test individual product endpoint
            self.test_get_single_product("ginger")
            self.test_get_single_product("turmeric")
        
        # Test form endpoints
        self.test_newsletter_subscription()
        self.test_product_inquiry()
        self.test_contact_form()
        
        # Print summary
        print("\n" + "=" * 50)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return True
        else:
            print(f"⚠️  {self.tests_run - self.tests_passed} tests failed")
            return False

def main():
    tester = HafizrecipeAPITester()
    success = tester.run_all_tests()
    
    # Save detailed results
    with open('/app/backend_test_results.json', 'w') as f:
        json.dump({
            'summary': {
                'total_tests': tester.tests_run,
                'passed_tests': tester.tests_passed,
                'success_rate': f"{(tester.tests_passed/tester.tests_run*100):.1f}%" if tester.tests_run > 0 else "0%",
                'timestamp': datetime.now().isoformat()
            },
            'test_results': tester.test_results
        }, f, indent=2)
    
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())
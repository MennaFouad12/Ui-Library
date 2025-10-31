import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {default as Button}from './Components/Button'
import {default as Alert, useToast}from './Components/Alert'
import {default as Card}from './Components/Card'
import {default as InputField}from './Components/InputField'
import {default as Modal}from './Components/Modal'
function App() {
  const [count, setCount] = useState(0)
const [form, setForm] = useState({
    email: '',
    password: '',
  });
const [isOpen, setIsOpen] = useState(false);
const { showToast, ToastContainer } = useToast();
  return (
    <>
  <div className="flex flex-wrap gap-2 p-4">
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="success">Success</Button>
    <Button variant="danger">Danger</Button>
    <Button variant="warning">Warning</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button loading>Loading</Button>
    <Button size="small">Small</Button>
    <Button size="large">Large</Button>
    <Button fullWidth>Full Width</Button>
  </div>


     <div className="max-w-md space-y-4 p-4">
      <InputField
        label="Email"
        type="email"
        placeholder="Enter your email"
        value={form.email}
        onChange={(e) => setForm({...form, email: e.target.value})}
        required
      />
      
      <InputField
        label="Password"
        type="password"
        placeholder="Enter your password"
        value={form.password}
        onChange={(e) => setForm({...form, password: e.target.value})}
        showPasswordToggle
        required
      />
      
      <InputField
        label="With Error"
        error="This field is required"
      />
      
      <InputField
        label="With Success"
        success
        helperText="Looks good!"
      />
    </div>





     <div className="flex flex-wrap gap-4 p-4">
    <Card.Product
      image="https://via.placeholder.com/300"
      title="Wireless Headphones"
      description="High-quality wireless headphones with noise cancellation and premium sound quality."
      price="199.99"
      originalPrice="249.99"
      rating="4.8"
      category="Electronics"
      onAddToCart={() => console.log('Add to cart')}
      onFavorite={() => console.log('Favorite')}
    />
    
    <Card.Profile
      image="https://via.placeholder.com/150"
      name="Sarah Johnson"
      title="Senior Designer"
      description="Creating beautiful user experiences with attention to detail and user-centered design principles."
      onMessage={() => console.log('Message')}
      onFollow={() => console.log('Follow')}
    />
  </div>





      <div className="p-4">
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Example Modal"
        size="medium"
      >
        <Modal.Body>
          <p className="mb-4">This is a reusable modal component built from scratch!</p>
          
          <InputField
            label="Name"
            placeholder="Enter your name"
            fullWidth
          />
          
          <InputField
            label="Email"
            type="email"
            placeholder="Enter your email"
            fullWidth
            className="mt-4"
          />
        </Modal.Body>
        
        <Modal.Footer>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setIsOpen(false)}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>






        <div className="p-4 space-y-4">
      <div className="space-y-2">
        <Alert variant="info">This is an info alert</Alert>
        <Alert variant="success" title="Success!">
          Operation completed successfully.
        </Alert>
        <Alert variant="warning" dismissible>
          This is a warning that can be dismissed.
        </Alert>
        <Alert variant="error" title="Error">
          Something went wrong. Please try again.
        </Alert>
      </div>
      
      <div className="flex gap-2">
        <Button onClick={() => showToast('Hello! This is a toast message.', { variant: 'info' })}>
          Show Info Toast
        </Button>
        <Button onClick={() => showToast('Success! Operation completed.', { variant: 'success' })}>
          Show Success Toast
        </Button>
        <Button onClick={() => showToast('Warning: Please check your input.', { variant: 'warning' })}>
          Show Warning Toast
        </Button>
        <Button onClick={() => showToast('Error: Something went wrong!', { variant: 'error' })}>
          Show Error Toast
        </Button>
      </div>
      
      <ToastContainer />
    </div>
    </>
  )
}

export default App

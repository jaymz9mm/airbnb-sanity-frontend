import React from 'react'
import { render, screen } from '@testing-library/react'
import Property from '../[slug]'

// Mock the Image component
jest.mock('../../../components/Image', () => {
  return function MockImage() {
    return <div data-testid="image">Image</div>
  }
})

// Mock the Review component
jest.mock('../../../components/Review', () => {
  return function MockReview() {
    return <div data-testid="review">Review</div>
  }
})

// Mock the Map component
jest.mock('../../../components/Map', () => {
  return function MockMap() {
    return <div data-testid="map">Map</div>
  }
})

// Mock Next.js Link component
jest.mock('next/link', () => {
  return function MockLink({ children, href }) {
    return <a href={href}>{children}</a>
  }
})

describe('Property Component - Change Dates Button', () => {
  const mockProps = {
    title: 'Beautiful Apartment',
    location: 'London, UK',
    propertyType: 'Apartment',
    mainImage: { asset: { _ref: 'image-123' } },
    images: [],
    pricePerNight: 150,
    beds: 2,
    bedrooms: 1,
    description: 'A beautiful apartment in London',
    host: {
      _id: 'host-123',
      name: 'John Doe',
      slug: 'john-doe',
      image: { asset: { _ref: 'host-image-123' } },
    },
    reviews: [],
  }

  test('renders the Change Dates button', () => {
    render(<Property {...mockProps} />)
    const button = screen.getByText('Change Dates')
    expect(button).toBeInTheDocument()
  })

  test('Change Dates button is wrapped in a Link component pointing to home', () => {
    render(<Property {...mockProps} />)
    const link = screen.getByRole('link', { name: /change dates/i })
    expect(link).toHaveAttribute('href', '/')
  })

  test('Change Dates button has correct styling class', () => {
    render(<Property {...mockProps} />)
    const button = screen.getByText('Change Dates')
    expect(button.parentElement).toHaveClass('button')
  })

  test('Change Dates button is clickable', () => {
    render(<Property {...mockProps} />)
    const link = screen.getByRole('link', { name: /change dates/i })
    expect(link).toBeEnabled()
  })

  test('Change Dates button is located in the price box section', () => {
    const { container } = render(<Property {...mockProps} />)
    const priceBox = container.querySelector('.price-box')
    const button = screen.getByText('Change Dates')
    expect(priceBox).toContainElement(button)
  })

  test('renders with multiple reviews', () => {
    const propsWithReviews = {
      ...mockProps,
      reviews: [
        {
          _key: 'review-1',
          _id: 'review-1',
          comment: 'Great place',
          traveller: { name: 'Jane' },
        },
        {
          _key: 'review-2',
          _id: 'review-2',
          comment: 'Amazing',
          traveller: { name: 'Bob' },
        },
      ],
    }
    render(<Property {...propsWithReviews} />)
    const button = screen.getByText('Change Dates')
    expect(button).toBeInTheDocument()
  })
})

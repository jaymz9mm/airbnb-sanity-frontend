import { sanityClient, urlFor } from "../sanity"
import Link from "next/link"
import { useRouter } from "next/router"
import { isMultiple } from "../utils"
import DashboardMap from "../components/DashboardMap"

const Home = ({ properties }) => {
  const router = useRouter()
  console.log(properties)

  const handleRefresh = () => {
    router.replace(router.asPath)
  }

  return (
    <>
      {properties && (
        <div className="main">
          <div className="feed-container">
            <div className="feed-header">
              <h1>Places to stay near you</h1>
              <button className="refresh-button" onClick={handleRefresh}>
                ↻ Refresh
              </button>
            </div>
            <div className="feed">
              {properties.map((property) => (
                <Link href={`property/${property.slug.current}`}>
                  <div key={property._id} className="card">
                    <img src={urlFor(property.mainImage)} />
                    <p>
                      {property.reviews.length} review
                      {isMultiple(property.reviews.length)}
                    </p>
                    <h3>{property.title}</h3>
                    <h3>
                      <b>£{property.pricePerNight}/per Night</b>
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <div className="map">
            <DashboardMap properties={properties} />
          </div>
        </div>
      )}
    </>
  )
}

export const getServerSideProps = async () => {
  const query = '*[ _type == "property"]'
  const properties = await sanityClient.fetch(query)

  if (!properties.length) {
    return {
      props: {
        properties: [],
      },
    }
  } else {
    return {
      props: {
        properties,
      },
    }
  }
}

export default Home

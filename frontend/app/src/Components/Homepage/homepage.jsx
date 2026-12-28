"use client"
import * as S from "./homepage.styles"

const Homepage = ({ menuRef, deliveryRef, scrollToCorrectHeight }) => {
	return (
		<S.HomepageSection>
			{/* <S.Banner>
				On Christmas Day (December 25th), we will accept takeout pickups until 11:00 AM, then close for the rest of the day. Order ahead to reserve your pickup time. Call us at (562) 926-6556 to order.
			</S.Banner> */}

			<S.HeroContent>
				<S.HomepageTagline>
					Sushi in Cerritos
					<S.TaglineSub>Family-owned and operated since 2005</S.TaglineSub>
				</S.HomepageTagline>
				<S.HomepageMenuLink
					$primary
					href="#menu"
					onClick={(e) => {
						e.preventDefault()
						scrollToCorrectHeight(e, menuRef)
					}}
				>
					View Menu
					<S.DownArrow />
				</S.HomepageMenuLink>
			</S.HeroContent>

			<S.HomepageInfoContainer>
				<S.HomepageAddress
					href="https://www.google.com/maps/dir/?api=1&destination=16436+Norwalk+Blvd%2C+Cerritos%2C+CA+90703"
					target="_blank"
					rel="noopener noreferrer"
				>
					16436 Norwalk Blvd, Cerritos, CA 90703
				</S.HomepageAddress>
				<S.HomepageHours>
					Mon &ndash; Sat: 11:30AM &ndash; 2:30PM &amp; 5:00PM &ndash; 9:00PM
				</S.HomepageHours>
				<S.HomepagePhone href="tel:+15629266556">
					(562) 926-6556
				</S.HomepagePhone>
			</S.HomepageInfoContainer>
		</S.HomepageSection>
	)
}

export default Homepage

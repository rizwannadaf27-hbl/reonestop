--
-- PostgreSQL database dump
--

\restrict W6MnCFG4XipkfztpUYb8QhIy6S58ZkobwxcGCn0QBxu2I1mW32gENGhvbkPE8fS

-- Dumped from database version 18.6
-- Dumped by pg_dump version 18.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public."_UserGroupMembers" DROP CONSTRAINT IF EXISTS "_UserGroupMembers_B_fkey";
ALTER TABLE IF EXISTS ONLY public."_UserGroupMembers" DROP CONSTRAINT IF EXISTS "_UserGroupMembers_A_fkey";
ALTER TABLE IF EXISTS ONLY public."_ConversationParticipants" DROP CONSTRAINT IF EXISTS "_ConversationParticipants_B_fkey";
ALTER TABLE IF EXISTS ONLY public."_ConversationParticipants" DROP CONSTRAINT IF EXISTS "_ConversationParticipants_A_fkey";
ALTER TABLE IF EXISTS ONLY public."Visit" DROP CONSTRAINT IF EXISTS "Visit_visitorId_fkey";
ALTER TABLE IF EXISTS ONLY public."Visit" DROP CONSTRAINT IF EXISTS "Visit_propertyId_fkey";
ALTER TABLE IF EXISTS ONLY public."ServiceAssignment" DROP CONSTRAINT IF EXISTS "ServiceAssignment_userId_fkey";
ALTER TABLE IF EXISTS ONLY public."ServiceAssignment" DROP CONSTRAINT IF EXISTS "ServiceAssignment_serviceId_fkey";
ALTER TABLE IF EXISTS ONLY public."ServiceAssignment" DROP CONSTRAINT IF EXISTS "ServiceAssignment_groupId_fkey";
ALTER TABLE IF EXISTS ONLY public."Review" DROP CONSTRAINT IF EXISTS "Review_reviewerId_fkey";
ALTER TABLE IF EXISTS ONLY public."Review" DROP CONSTRAINT IF EXISTS "Review_agentProfileId_fkey";
ALTER TABLE IF EXISTS ONLY public."RequirementMatch" DROP CONSTRAINT IF EXISTS "RequirementMatch_requirementId_fkey";
ALTER TABLE IF EXISTS ONLY public."RequirementMatch" DROP CONSTRAINT IF EXISTS "RequirementMatch_propertyId_fkey";
ALTER TABLE IF EXISTS ONLY public."RecentlyViewed" DROP CONSTRAINT IF EXISTS "RecentlyViewed_userId_fkey";
ALTER TABLE IF EXISTS ONLY public."RecentlyViewed" DROP CONSTRAINT IF EXISTS "RecentlyViewed_propertyId_fkey";
ALTER TABLE IF EXISTS ONLY public."Property" DROP CONSTRAINT IF EXISTS "Property_ownerId_fkey";
ALTER TABLE IF EXISTS ONLY public."Property" DROP CONSTRAINT IF EXISTS "Property_localityId_fkey";
ALTER TABLE IF EXISTS ONLY public."Property" DROP CONSTRAINT IF EXISTS "Property_cityId_fkey";
ALTER TABLE IF EXISTS ONLY public."PropertyRequirement" DROP CONSTRAINT IF EXISTS "PropertyRequirement_userId_fkey";
ALTER TABLE IF EXISTS ONLY public."PropertyRequirement" DROP CONSTRAINT IF EXISTS "PropertyRequirement_assignedAdminId_fkey";
ALTER TABLE IF EXISTS ONLY public."PropertyReport" DROP CONSTRAINT IF EXISTS "PropertyReport_reporterId_fkey";
ALTER TABLE IF EXISTS ONLY public."PropertyReport" DROP CONSTRAINT IF EXISTS "PropertyReport_propertyId_fkey";
ALTER TABLE IF EXISTS ONLY public."PropertyImage" DROP CONSTRAINT IF EXISTS "PropertyImage_propertyId_fkey";
ALTER TABLE IF EXISTS ONLY public."PropertyAmenity" DROP CONSTRAINT IF EXISTS "PropertyAmenity_propertyId_fkey";
ALTER TABLE IF EXISTS ONLY public."PropertyAmenity" DROP CONSTRAINT IF EXISTS "PropertyAmenity_amenityId_fkey";
ALTER TABLE IF EXISTS ONLY public."Notification" DROP CONSTRAINT IF EXISTS "Notification_userId_fkey";
ALTER TABLE IF EXISTS ONLY public."Message" DROP CONSTRAINT IF EXISTS "Message_senderId_fkey";
ALTER TABLE IF EXISTS ONLY public."Message" DROP CONSTRAINT IF EXISTS "Message_receiverId_fkey";
ALTER TABLE IF EXISTS ONLY public."Message" DROP CONSTRAINT IF EXISTS "Message_conversationId_fkey";
ALTER TABLE IF EXISTS ONLY public."Locality" DROP CONSTRAINT IF EXISTS "Locality_cityId_fkey";
ALTER TABLE IF EXISTS ONLY public."Favourite" DROP CONSTRAINT IF EXISTS "Favourite_userId_fkey";
ALTER TABLE IF EXISTS ONLY public."Favourite" DROP CONSTRAINT IF EXISTS "Favourite_propertyId_fkey";
ALTER TABLE IF EXISTS ONLY public."Enquiry" DROP CONSTRAINT IF EXISTS "Enquiry_senderId_fkey";
ALTER TABLE IF EXISTS ONLY public."Enquiry" DROP CONSTRAINT IF EXISTS "Enquiry_propertyId_fkey";
ALTER TABLE IF EXISTS ONLY public."Conversation" DROP CONSTRAINT IF EXISTS "Conversation_propertyId_fkey";
ALTER TABLE IF EXISTS ONLY public."AuditLog" DROP CONSTRAINT IF EXISTS "AuditLog_serviceId_fkey";
ALTER TABLE IF EXISTS ONLY public."AgentProfile" DROP CONSTRAINT IF EXISTS "AgentProfile_userId_fkey";
DROP INDEX IF EXISTS public."_UserGroupMembers_B_index";
DROP INDEX IF EXISTS public."_ConversationParticipants_B_index";
DROP INDEX IF EXISTS public."Visit_visitorId_idx";
DROP INDEX IF EXISTS public."Visit_status_idx";
DROP INDEX IF EXISTS public."Visit_propertyId_idx";
DROP INDEX IF EXISTS public."Visit_date_idx";
DROP INDEX IF EXISTS public."Visit_createdAt_idx";
DROP INDEX IF EXISTS public."User_role_idx";
DROP INDEX IF EXISTS public."User_email_key";
DROP INDEX IF EXISTS public."User_email_idx";
DROP INDEX IF EXISTS public."User_customId_key";
DROP INDEX IF EXISTS public."UserGroup_name_key";
DROP INDEX IF EXISTS public."UserGroup_name_idx";
DROP INDEX IF EXISTS public."ServiceAssignment_userId_idx";
DROP INDEX IF EXISTS public."ServiceAssignment_serviceId_userId_key";
DROP INDEX IF EXISTS public."ServiceAssignment_serviceId_idx";
DROP INDEX IF EXISTS public."ServiceAssignment_serviceId_groupId_key";
DROP INDEX IF EXISTS public."ServiceAssignment_groupId_idx";
DROP INDEX IF EXISTS public."Review_reviewerId_idx";
DROP INDEX IF EXISTS public."Review_reviewerId_agentProfileId_key";
DROP INDEX IF EXISTS public."Review_agentProfileId_idx";
DROP INDEX IF EXISTS public."RequirementMatch_requirementId_propertyId_key";
DROP INDEX IF EXISTS public."RequirementMatch_requirementId_idx";
DROP INDEX IF EXISTS public."RequirementMatch_propertyId_idx";
DROP INDEX IF EXISTS public."RequirementMatch_createdAt_idx";
DROP INDEX IF EXISTS public."RequirementMatch_actionStatus_idx";
DROP INDEX IF EXISTS public."RecentlyViewed_viewedAt_idx";
DROP INDEX IF EXISTS public."RecentlyViewed_userId_propertyId_key";
DROP INDEX IF EXISTS public."RecentlyViewed_userId_idx";
DROP INDEX IF EXISTS public."RecentlyViewed_propertyId_idx";
DROP INDEX IF EXISTS public."ReService_slug_key";
DROP INDEX IF EXISTS public."ReService_slug_idx";
DROP INDEX IF EXISTS public."ReService_showOnHome_idx";
DROP INDEX IF EXISTS public."ReService_isActive_idx";
DROP INDEX IF EXISTS public."ReService_displayOrder_idx";
DROP INDEX IF EXISTS public."Property_transactionType_idx";
DROP INDEX IF EXISTS public."Property_subcategory_idx";
DROP INDEX IF EXISTS public."Property_status_idx";
DROP INDEX IF EXISTS public."Property_slug_key";
DROP INDEX IF EXISTS public."Property_propertyType_idx";
DROP INDEX IF EXISTS public."Property_price_idx";
DROP INDEX IF EXISTS public."Property_ownerType_idx";
DROP INDEX IF EXISTS public."Property_ownerId_idx";
DROP INDEX IF EXISTS public."Property_localityId_idx";
DROP INDEX IF EXISTS public."Property_isFeatured_idx";
DROP INDEX IF EXISTS public."Property_createdAt_idx";
DROP INDEX IF EXISTS public."Property_cityId_idx";
DROP INDEX IF EXISTS public."Property_category_idx";
DROP INDEX IF EXISTS public."Property_bedrooms_idx";
DROP INDEX IF EXISTS public."PropertyRequirement_userId_idx";
DROP INDEX IF EXISTS public."PropertyRequirement_subcategory_idx";
DROP INDEX IF EXISTS public."PropertyRequirement_status_idx";
DROP INDEX IF EXISTS public."PropertyRequirement_service_idx";
DROP INDEX IF EXISTS public."PropertyRequirement_requirementCode_key";
DROP INDEX IF EXISTS public."PropertyRequirement_createdAt_idx";
DROP INDEX IF EXISTS public."PropertyRequirement_city_idx";
DROP INDEX IF EXISTS public."PropertyRequirement_category_idx";
DROP INDEX IF EXISTS public."PropertyReport_reporterId_idx";
DROP INDEX IF EXISTS public."PropertyReport_propertyId_idx";
DROP INDEX IF EXISTS public."PropertyReport_createdAt_idx";
DROP INDEX IF EXISTS public."PropertyImage_propertyId_idx";
DROP INDEX IF EXISTS public."PropertyImage_isPrimary_idx";
DROP INDEX IF EXISTS public."PropertyAmenity_propertyId_idx";
DROP INDEX IF EXISTS public."PropertyAmenity_amenityId_idx";
DROP INDEX IF EXISTS public."Notification_userId_idx";
DROP INDEX IF EXISTS public."Notification_isRead_idx";
DROP INDEX IF EXISTS public."Notification_createdAt_idx";
DROP INDEX IF EXISTS public."Message_senderId_idx";
DROP INDEX IF EXISTS public."Message_receiverId_idx";
DROP INDEX IF EXISTS public."Message_isRead_idx";
DROP INDEX IF EXISTS public."Message_createdAt_idx";
DROP INDEX IF EXISTS public."Message_conversationId_idx";
DROP INDEX IF EXISTS public."Locality_name_cityId_key";
DROP INDEX IF EXISTS public."Locality_cityId_idx";
DROP INDEX IF EXISTS public."Favourite_userId_propertyId_key";
DROP INDEX IF EXISTS public."Favourite_userId_idx";
DROP INDEX IF EXISTS public."Favourite_propertyId_idx";
DROP INDEX IF EXISTS public."Enquiry_status_idx";
DROP INDEX IF EXISTS public."Enquiry_senderId_idx";
DROP INDEX IF EXISTS public."Enquiry_propertyId_idx";
DROP INDEX IF EXISTS public."Enquiry_createdAt_idx";
DROP INDEX IF EXISTS public."Conversation_updatedAt_idx";
DROP INDEX IF EXISTS public."Conversation_propertyId_idx";
DROP INDEX IF EXISTS public."City_slug_key";
DROP INDEX IF EXISTS public."City_name_key";
DROP INDEX IF EXISTS public."AuditLog_userId_idx";
DROP INDEX IF EXISTS public."AuditLog_timestamp_idx";
DROP INDEX IF EXISTS public."AuditLog_status_idx";
DROP INDEX IF EXISTS public."AuditLog_serviceId_idx";
DROP INDEX IF EXISTS public."AuditLog_action_idx";
DROP INDEX IF EXISTS public."Amenity_name_key";
DROP INDEX IF EXISTS public."AgentProfile_userId_key";
DROP INDEX IF EXISTS public."Advertisement_placement_idx";
DROP INDEX IF EXISTS public."Advertisement_isTest_idx";
DROP INDEX IF EXISTS public."Advertisement_isExclusive_idx";
DROP INDEX IF EXISTS public."Advertisement_isActive_idx";
DROP INDEX IF EXISTS public."Advertisement_displayOrder_idx";
ALTER TABLE IF EXISTS ONLY public.coming_soon_settings DROP CONSTRAINT IF EXISTS coming_soon_settings_pkey;
ALTER TABLE IF EXISTS ONLY public.coming_soon_settings DROP CONSTRAINT IF EXISTS coming_soon_settings_page_key_key;
ALTER TABLE IF EXISTS ONLY public._prisma_migrations DROP CONSTRAINT IF EXISTS _prisma_migrations_pkey;
ALTER TABLE IF EXISTS ONLY public."_UserGroupMembers" DROP CONSTRAINT IF EXISTS "_UserGroupMembers_AB_pkey";
ALTER TABLE IF EXISTS ONLY public."_ConversationParticipants" DROP CONSTRAINT IF EXISTS "_ConversationParticipants_AB_pkey";
ALTER TABLE IF EXISTS ONLY public."Visit" DROP CONSTRAINT IF EXISTS "Visit_pkey";
ALTER TABLE IF EXISTS ONLY public."User" DROP CONSTRAINT IF EXISTS "User_pkey";
ALTER TABLE IF EXISTS ONLY public."UserGroup" DROP CONSTRAINT IF EXISTS "UserGroup_pkey";
ALTER TABLE IF EXISTS ONLY public."SystemSetting" DROP CONSTRAINT IF EXISTS "SystemSetting_pkey";
ALTER TABLE IF EXISTS ONLY public."ServiceAssignment" DROP CONSTRAINT IF EXISTS "ServiceAssignment_pkey";
ALTER TABLE IF EXISTS ONLY public."Review" DROP CONSTRAINT IF EXISTS "Review_pkey";
ALTER TABLE IF EXISTS ONLY public."RequirementMatch" DROP CONSTRAINT IF EXISTS "RequirementMatch_pkey";
ALTER TABLE IF EXISTS ONLY public."RecentlyViewed" DROP CONSTRAINT IF EXISTS "RecentlyViewed_pkey";
ALTER TABLE IF EXISTS ONLY public."ReService" DROP CONSTRAINT IF EXISTS "ReService_pkey";
ALTER TABLE IF EXISTS ONLY public."Property" DROP CONSTRAINT IF EXISTS "Property_pkey";
ALTER TABLE IF EXISTS ONLY public."PropertyRequirement" DROP CONSTRAINT IF EXISTS "PropertyRequirement_pkey";
ALTER TABLE IF EXISTS ONLY public."PropertyReport" DROP CONSTRAINT IF EXISTS "PropertyReport_pkey";
ALTER TABLE IF EXISTS ONLY public."PropertyImage" DROP CONSTRAINT IF EXISTS "PropertyImage_pkey";
ALTER TABLE IF EXISTS ONLY public."PropertyAmenity" DROP CONSTRAINT IF EXISTS "PropertyAmenity_pkey";
ALTER TABLE IF EXISTS ONLY public."Notification" DROP CONSTRAINT IF EXISTS "Notification_pkey";
ALTER TABLE IF EXISTS ONLY public."Message" DROP CONSTRAINT IF EXISTS "Message_pkey";
ALTER TABLE IF EXISTS ONLY public."Locality" DROP CONSTRAINT IF EXISTS "Locality_pkey";
ALTER TABLE IF EXISTS ONLY public."Favourite" DROP CONSTRAINT IF EXISTS "Favourite_pkey";
ALTER TABLE IF EXISTS ONLY public."Enquiry" DROP CONSTRAINT IF EXISTS "Enquiry_pkey";
ALTER TABLE IF EXISTS ONLY public."Conversation" DROP CONSTRAINT IF EXISTS "Conversation_pkey";
ALTER TABLE IF EXISTS ONLY public."City" DROP CONSTRAINT IF EXISTS "City_pkey";
ALTER TABLE IF EXISTS ONLY public."AuditLog" DROP CONSTRAINT IF EXISTS "AuditLog_pkey";
ALTER TABLE IF EXISTS ONLY public."Amenity" DROP CONSTRAINT IF EXISTS "Amenity_pkey";
ALTER TABLE IF EXISTS ONLY public."AgentProfile" DROP CONSTRAINT IF EXISTS "AgentProfile_pkey";
ALTER TABLE IF EXISTS ONLY public."Advertisement" DROP CONSTRAINT IF EXISTS "Advertisement_pkey";
DROP TABLE IF EXISTS public.coming_soon_settings;
DROP TABLE IF EXISTS public._prisma_migrations;
DROP TABLE IF EXISTS public."_UserGroupMembers";
DROP TABLE IF EXISTS public."_ConversationParticipants";
DROP TABLE IF EXISTS public."Visit";
DROP TABLE IF EXISTS public."UserGroup";
DROP TABLE IF EXISTS public."User";
DROP TABLE IF EXISTS public."SystemSetting";
DROP TABLE IF EXISTS public."ServiceAssignment";
DROP TABLE IF EXISTS public."Review";
DROP TABLE IF EXISTS public."RequirementMatch";
DROP TABLE IF EXISTS public."RecentlyViewed";
DROP TABLE IF EXISTS public."ReService";
DROP TABLE IF EXISTS public."PropertyRequirement";
DROP TABLE IF EXISTS public."PropertyReport";
DROP TABLE IF EXISTS public."PropertyImage";
DROP TABLE IF EXISTS public."PropertyAmenity";
DROP TABLE IF EXISTS public."Property";
DROP TABLE IF EXISTS public."Notification";
DROP TABLE IF EXISTS public."Message";
DROP TABLE IF EXISTS public."Locality";
DROP TABLE IF EXISTS public."Favourite";
DROP TABLE IF EXISTS public."Enquiry";
DROP TABLE IF EXISTS public."Conversation";
DROP TABLE IF EXISTS public."City";
DROP TABLE IF EXISTS public."AuditLog";
DROP TABLE IF EXISTS public."Amenity";
DROP TABLE IF EXISTS public."AgentProfile";
DROP TABLE IF EXISTS public."Advertisement";
DROP TYPE IF EXISTS public."VisitType";
DROP TYPE IF EXISTS public."VisitStatus";
DROP TYPE IF EXISTS public."TransactionType";
DROP TYPE IF EXISTS public."TenantPreference";
DROP TYPE IF EXISTS public."Role";
DROP TYPE IF EXISTS public."RequirementStatus";
DROP TYPE IF EXISTS public."ReportReason";
DROP TYPE IF EXISTS public."PropertyType";
DROP TYPE IF EXISTS public."PropertyStatus";
DROP TYPE IF EXISTS public."PropertyImageCategory";
DROP TYPE IF EXISTS public."PossessionStatus";
DROP TYPE IF EXISTS public."OwnershipType";
DROP TYPE IF EXISTS public."NotificationType";
DROP TYPE IF EXISTS public."MatchActionStatus";
DROP TYPE IF EXISTS public."FurnishingStatus";
DROP TYPE IF EXISTS public."FacingDirection";
DROP TYPE IF EXISTS public."EnquiryStatus";
DROP TYPE IF EXISTS public."AreaUnit";
DROP TYPE IF EXISTS public."AdPlacement";
DROP TYPE IF EXISTS public."AdFormat";
DROP SCHEMA IF EXISTS public;
--
-- Name: public; Type: SCHEMA; Schema: -; Owner: pg_database_owner
--

CREATE SCHEMA public;


ALTER SCHEMA public OWNER TO pg_database_owner;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: pg_database_owner
--

COMMENT ON SCHEMA public IS 'standard public schema';


--
-- Name: AdFormat; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."AdFormat" AS ENUM (
    'FULL_WIDTH',
    'HALF_WIDTH',
    'QUAD_GRID'
);


ALTER TYPE public."AdFormat" OWNER TO postgres;

--
-- Name: AdPlacement; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."AdPlacement" AS ENUM (
    'HOME_ONLY',
    'INNER_ONLY',
    'BOTH',
    'PROPERTIES_ONLY',
    'PROPERTY_DETAIL_ONLY'
);


ALTER TYPE public."AdPlacement" OWNER TO postgres;

--
-- Name: AreaUnit; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."AreaUnit" AS ENUM (
    'SQFT',
    'SQYRD',
    'ACRE'
);


ALTER TYPE public."AreaUnit" OWNER TO postgres;

--
-- Name: EnquiryStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."EnquiryStatus" AS ENUM (
    'NEW',
    'CONTACTED',
    'INTERESTED',
    'VISIT_SCHEDULED',
    'CLOSED',
    'SPAM'
);


ALTER TYPE public."EnquiryStatus" OWNER TO postgres;

--
-- Name: FacingDirection; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."FacingDirection" AS ENUM (
    'EAST',
    'WEST',
    'NORTH',
    'SOUTH',
    'NORTHEAST',
    'NORTHWEST',
    'SOUTHEAST',
    'SOUTHWEST'
);


ALTER TYPE public."FacingDirection" OWNER TO postgres;

--
-- Name: FurnishingStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."FurnishingStatus" AS ENUM (
    'UNFURNISHED',
    'SEMI_FURNISHED',
    'FULLY_FURNISHED'
);


ALTER TYPE public."FurnishingStatus" OWNER TO postgres;

--
-- Name: MatchActionStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."MatchActionStatus" AS ENUM (
    'ACCEPTED',
    'UPDATED_USER',
    'WAITING_FOR_RESPONSE',
    'USER_LIKED',
    'USER_REJECTED',
    'DEAL_DONE'
);


ALTER TYPE public."MatchActionStatus" OWNER TO postgres;

--
-- Name: NotificationType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."NotificationType" AS ENUM (
    'ENQUIRY',
    'VISIT_BOOKED',
    'VISIT_CONFIRMED',
    'VISIT_REJECTED',
    'VISIT_RESCHEDULED',
    'PROPERTY_APPROVED',
    'PROPERTY_REJECTED',
    'PROPERTY_STATUS_CHANGED',
    'MESSAGE_RECEIVED',
    'ADMIN_ALERT'
);


ALTER TYPE public."NotificationType" OWNER TO postgres;

--
-- Name: OwnershipType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."OwnershipType" AS ENUM (
    'FREEHOLD',
    'LEASEHOLD',
    'CO_OPERATIVE',
    'POWER_OF_ATTORNEY'
);


ALTER TYPE public."OwnershipType" OWNER TO postgres;

--
-- Name: PossessionStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."PossessionStatus" AS ENUM (
    'UNDER_CONSTRUCTION',
    'READY_TO_MOVE'
);


ALTER TYPE public."PossessionStatus" OWNER TO postgres;

--
-- Name: PropertyImageCategory; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."PropertyImageCategory" AS ENUM (
    'EXTERIOR',
    'INTERIOR',
    'BEDROOM',
    'BATHROOM',
    'KITCHEN',
    'PLAN'
);


ALTER TYPE public."PropertyImageCategory" OWNER TO postgres;

--
-- Name: PropertyStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."PropertyStatus" AS ENUM (
    'DRAFT',
    'PENDING_VERIFICATION',
    'ACTIVE',
    'REJECTED',
    'RENTED',
    'SOLD',
    'LEASED',
    'ARCHIVED',
    'SUSPENDED',
    'CHANGES_REQUESTED',
    'APPROVED'
);


ALTER TYPE public."PropertyStatus" OWNER TO postgres;

--
-- Name: PropertyType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."PropertyType" AS ENUM (
    'APARTMENT',
    'INDEPENDENT_HOUSE',
    'VILLA',
    'STUDIO_APARTMENT',
    'PENTHOUSE',
    'BUILDER_FLOOR',
    'RESIDENTIAL_PLOT',
    'FARM_HOUSE',
    'PG',
    'CO_LIVING',
    'SHARED_ROOM',
    'OFFICE_SPACE',
    'COWORKING_SPACE',
    'SHOP',
    'SHOWROOM',
    'WAREHOUSE',
    'INDUSTRIAL_PROPERTY',
    'COMMERCIAL_LAND',
    'DEVELOPER_SITE',
    'PLOT',
    'AGRICULTURE_LAND',
    'RESORT',
    'INDUSTRIAL_SITE',
    'INDUSTRIAL_BUILDING',
    'HOTEL',
    'COMMERCIAL_COMPLEX'
);


ALTER TYPE public."PropertyType" OWNER TO postgres;

--
-- Name: ReportReason; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."ReportReason" AS ENUM (
    'FAKE_PROPERTY',
    'INCORRECT_INFORMATION',
    'DUPLICATE_LISTING',
    'ALREADY_SOLD_OR_RENTED',
    'SUSPICIOUS_OWNER',
    'SPAM',
    'OTHER'
);


ALTER TYPE public."ReportReason" OWNER TO postgres;

--
-- Name: RequirementStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."RequirementStatus" AS ENUM (
    'NEW',
    'UNDER_REVIEW',
    'MATCHED',
    'CONTACTED',
    'CLOSED'
);


ALTER TYPE public."RequirementStatus" OWNER TO postgres;

--
-- Name: Role; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."Role" AS ENUM (
    'USER',
    'OWNER',
    'AGENT',
    'ADMIN'
);


ALTER TYPE public."Role" OWNER TO postgres;

--
-- Name: TenantPreference; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."TenantPreference" AS ENUM (
    'BACHELORS',
    'FAMILY',
    'COMPANY',
    'ANY',
    'VEG',
    'NON_VEG'
);


ALTER TYPE public."TenantPreference" OWNER TO postgres;

--
-- Name: TransactionType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."TransactionType" AS ENUM (
    'RENT',
    'SALE',
    'LEASE'
);


ALTER TYPE public."TransactionType" OWNER TO postgres;

--
-- Name: VisitStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."VisitStatus" AS ENUM (
    'PENDING',
    'CONFIRMED',
    'COMPLETED',
    'CANCELLED',
    'REJECTED'
);


ALTER TYPE public."VisitStatus" OWNER TO postgres;

--
-- Name: VisitType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."VisitType" AS ENUM (
    'IN_PERSON',
    'VIDEO_TOUR'
);


ALTER TYPE public."VisitType" OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Advertisement; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Advertisement" (
    id text NOT NULL,
    name text NOT NULL,
    "imageUrl" text NOT NULL,
    "targetUrl" text NOT NULL,
    placement public."AdPlacement" DEFAULT 'BOTH'::public."AdPlacement" NOT NULL,
    format public."AdFormat" DEFAULT 'FULL_WIDTH'::public."AdFormat" NOT NULL,
    "isExclusive" boolean DEFAULT false NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    "displayOrder" integer DEFAULT 0 NOT NULL,
    "clickCount" integer DEFAULT 0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    description text,
    "isTest" boolean DEFAULT false NOT NULL
);


ALTER TABLE public."Advertisement" OWNER TO postgres;

--
-- Name: AgentProfile; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."AgentProfile" (
    id text NOT NULL,
    "userId" text NOT NULL,
    "companyName" text,
    "experienceYears" integer,
    "licenseNumber" text,
    bio text,
    "ratingAverage" double precision DEFAULT 0.0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    "isFeatured" boolean DEFAULT true NOT NULL
);


ALTER TABLE public."AgentProfile" OWNER TO postgres;

--
-- Name: Amenity; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Amenity" (
    id text NOT NULL,
    name text NOT NULL,
    icon text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Amenity" OWNER TO postgres;

--
-- Name: AuditLog; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."AuditLog" (
    id text NOT NULL,
    "timestamp" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "userId" text NOT NULL,
    "userName" text NOT NULL,
    "userRole" text NOT NULL,
    action text NOT NULL,
    "serviceId" text,
    "serviceName" text,
    "recordId" text,
    status text DEFAULT 'SUCCESS'::text NOT NULL,
    details jsonb,
    "ipAddress" text,
    "userAgent" text
);


ALTER TABLE public."AuditLog" OWNER TO postgres;

--
-- Name: City; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."City" (
    id text NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."City" OWNER TO postgres;

--
-- Name: Conversation; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Conversation" (
    id text NOT NULL,
    "propertyId" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Conversation" OWNER TO postgres;

--
-- Name: Enquiry; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Enquiry" (
    id text NOT NULL,
    "propertyId" text NOT NULL,
    "senderId" text NOT NULL,
    name text NOT NULL,
    email text NOT NULL,
    phone text NOT NULL,
    message text NOT NULL,
    status public."EnquiryStatus" DEFAULT 'NEW'::public."EnquiryStatus" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Enquiry" OWNER TO postgres;

--
-- Name: Favourite; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Favourite" (
    id text NOT NULL,
    "userId" text NOT NULL,
    "propertyId" text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Favourite" OWNER TO postgres;

--
-- Name: Locality; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Locality" (
    id text NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    "cityId" text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Locality" OWNER TO postgres;

--
-- Name: Message; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Message" (
    id text NOT NULL,
    "conversationId" text NOT NULL,
    "senderId" text NOT NULL,
    "receiverId" text NOT NULL,
    content text NOT NULL,
    "isRead" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Message" OWNER TO postgres;

--
-- Name: Notification; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Notification" (
    id text NOT NULL,
    "userId" text NOT NULL,
    type public."NotificationType" NOT NULL,
    message text NOT NULL,
    "isRead" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Notification" OWNER TO postgres;

--
-- Name: Property; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Property" (
    id text NOT NULL,
    title text NOT NULL,
    slug text NOT NULL,
    description text NOT NULL,
    "transactionType" public."TransactionType" NOT NULL,
    "propertyType" public."PropertyType" NOT NULL,
    price numeric(15,2) NOT NULL,
    "monthlyRent" numeric(12,2),
    "securityDeposit" numeric(12,2),
    "maintenanceCharges" numeric(10,2),
    "leaseDuration" integer,
    "priceNegotiable" boolean DEFAULT false NOT NULL,
    bhk integer,
    bedrooms integer,
    bathrooms integer,
    balconies integer,
    "totalRooms" integer,
    "carpetArea" integer DEFAULT 0,
    "builtUpArea" integer,
    "superBuiltUpArea" integer,
    "plotArea" integer,
    "areaUnit" public."AreaUnit" DEFAULT 'SQFT'::public."AreaUnit" NOT NULL,
    "floorNumber" integer,
    "totalFloors" integer,
    "propertyAge" integer,
    "possessionStatus" public."PossessionStatus" DEFAULT 'READY_TO_MOVE'::public."PossessionStatus",
    "availableFrom" timestamp(3) without time zone,
    facing public."FacingDirection",
    "furnishingStatus" public."FurnishingStatus" DEFAULT 'UNFURNISHED'::public."FurnishingStatus",
    "coveredParking" integer DEFAULT 0 NOT NULL,
    "openParking" integer DEFAULT 0 NOT NULL,
    "ownershipType" public."OwnershipType" DEFAULT 'FREEHOLD'::public."OwnershipType" NOT NULL,
    "tenantPreference" public."TenantPreference" DEFAULT 'ANY'::public."TenantPreference" NOT NULL,
    country text DEFAULT 'India'::text NOT NULL,
    state text DEFAULT 'Karnataka'::text NOT NULL,
    "cityId" text NOT NULL,
    "localityId" text NOT NULL,
    "fullAddress" text NOT NULL,
    landmark text,
    pincode text DEFAULT '560001'::text NOT NULL,
    latitude double precision,
    longitude double precision,
    "reraId" text,
    "isReraApproved" boolean DEFAULT false NOT NULL,
    "isVerified" boolean DEFAULT false NOT NULL,
    "isFeatured" boolean DEFAULT false NOT NULL,
    status public."PropertyStatus" DEFAULT 'DRAFT'::public."PropertyStatus" NOT NULL,
    "rejectionReason" text,
    "viewCount" integer DEFAULT 0 NOT NULL,
    "ownerId" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    "listedBy" text,
    "saleType" text,
    "videoUrl" text,
    acres double precision,
    "additionalDetails" text,
    "approvedAt" timestamp(3) without time zone,
    "approvedById" text,
    category text,
    "changesRequestedNotes" text,
    "contactEmail" text,
    "contactNumber" text,
    currency text DEFAULT 'INR'::text NOT NULL,
    "customBhk" integer,
    "developerName" text,
    "guestName" text,
    "hotelRooms" integer,
    "industrialAreaName" text,
    "isGuestSubmission" boolean DEFAULT false NOT NULL,
    "landSize" text,
    "layoutName" text,
    "ownerType" text,
    "privateSellingReason" text,
    "publishedAt" timestamp(3) without time zone,
    "siteFacing" text,
    "siteSize" text,
    subcategory text,
    "pricePerSqFt" numeric(12,2)
);


ALTER TABLE public."Property" OWNER TO postgres;

--
-- Name: PropertyAmenity; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."PropertyAmenity" (
    "propertyId" text NOT NULL,
    "amenityId" text NOT NULL
);


ALTER TABLE public."PropertyAmenity" OWNER TO postgres;

--
-- Name: PropertyImage; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."PropertyImage" (
    id text NOT NULL,
    "propertyId" text NOT NULL,
    url text NOT NULL,
    "publicId" text,
    "altText" text,
    category public."PropertyImageCategory" DEFAULT 'EXTERIOR'::public."PropertyImageCategory" NOT NULL,
    "isPrimary" boolean DEFAULT false NOT NULL,
    "sortOrder" integer DEFAULT 0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."PropertyImage" OWNER TO postgres;

--
-- Name: PropertyReport; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."PropertyReport" (
    id text NOT NULL,
    "propertyId" text NOT NULL,
    "reporterId" text NOT NULL,
    reason public."ReportReason" NOT NULL,
    details text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."PropertyReport" OWNER TO postgres;

--
-- Name: PropertyRequirement; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."PropertyRequirement" (
    id text NOT NULL,
    "requirementCode" text NOT NULL,
    service text DEFAULT 'Buying'::text NOT NULL,
    category text NOT NULL,
    subcategory text NOT NULL,
    "propertyType" public."PropertyType",
    city text NOT NULL,
    location text NOT NULL,
    bhk integer,
    "customBhk" integer,
    "siteSize" text,
    "siteFacing" text,
    "preferredDeveloper" text,
    acres double precision,
    "industrialArea" text,
    purpose text,
    rooms integer,
    "additionalDetails" text,
    specifications jsonb,
    "contactNumber" text NOT NULL,
    email text,
    "userName" text,
    "userId" text,
    "isGuest" boolean DEFAULT true NOT NULL,
    status public."RequirementStatus" DEFAULT 'NEW'::public."RequirementStatus" NOT NULL,
    "adminNotes" text,
    "assignedAdminId" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."PropertyRequirement" OWNER TO postgres;

--
-- Name: ReService; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ReService" (
    id text NOT NULL,
    slug text NOT NULL,
    name text NOT NULL,
    description text,
    icon text,
    "displayOrder" integer DEFAULT 0 NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    "showOnHome" boolean DEFAULT true NOT NULL,
    "isSystem" boolean DEFAULT false NOT NULL,
    config jsonb,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ReService" OWNER TO postgres;

--
-- Name: RecentlyViewed; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."RecentlyViewed" (
    id text NOT NULL,
    "userId" text NOT NULL,
    "propertyId" text NOT NULL,
    "viewedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."RecentlyViewed" OWNER TO postgres;

--
-- Name: RequirementMatch; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."RequirementMatch" (
    id text NOT NULL,
    "requirementId" text NOT NULL,
    "propertyId" text NOT NULL,
    "matchedFields" text[],
    "matchReason" text NOT NULL,
    "actionStatus" public."MatchActionStatus" DEFAULT 'WAITING_FOR_RESPONSE'::public."MatchActionStatus" NOT NULL,
    "actionNotes" text,
    "notifiedAdmin" boolean DEFAULT false NOT NULL,
    "notifiedAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."RequirementMatch" OWNER TO postgres;

--
-- Name: Review; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Review" (
    id text NOT NULL,
    "reviewerId" text NOT NULL,
    "agentProfileId" text NOT NULL,
    rating integer NOT NULL,
    comment text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Review" OWNER TO postgres;

--
-- Name: ServiceAssignment; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ServiceAssignment" (
    id text NOT NULL,
    "serviceId" text NOT NULL,
    "userId" text,
    "groupId" text,
    "canView" boolean DEFAULT true NOT NULL,
    "canCreate" boolean DEFAULT false NOT NULL,
    "canEdit" boolean DEFAULT false NOT NULL,
    "canUpdate" boolean DEFAULT false NOT NULL,
    "canDelete" boolean DEFAULT false NOT NULL,
    "canPublish" boolean DEFAULT false NOT NULL,
    "canRespondEmail" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ServiceAssignment" OWNER TO postgres;

--
-- Name: SystemSetting; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."SystemSetting" (
    key text NOT NULL,
    value text NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."SystemSetting" OWNER TO postgres;

--
-- Name: User; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."User" (
    id text NOT NULL,
    email text NOT NULL,
    "passwordHash" text NOT NULL,
    name text NOT NULL,
    phone text,
    role public."Role" DEFAULT 'USER'::public."Role" NOT NULL,
    avatar text,
    "isEmailVerified" boolean DEFAULT false NOT NULL,
    "emailVerificationToken" text,
    "passwordResetToken" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    "customId" text,
    "isApproved" boolean DEFAULT false NOT NULL,
    "isSuspended" boolean DEFAULT false NOT NULL,
    "plainPassword" text,
    "isSuperAdmin" boolean DEFAULT false NOT NULL,
    "passwordResetExpires" timestamp(3) without time zone
);


ALTER TABLE public."User" OWNER TO postgres;

--
-- Name: UserGroup; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."UserGroup" (
    id text NOT NULL,
    name text NOT NULL,
    description text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."UserGroup" OWNER TO postgres;

--
-- Name: Visit; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Visit" (
    id text NOT NULL,
    "propertyId" text NOT NULL,
    "visitorId" text NOT NULL,
    date timestamp(3) without time zone NOT NULL,
    "timeSlot" text NOT NULL,
    status public."VisitStatus" DEFAULT 'PENDING'::public."VisitStatus" NOT NULL,
    type public."VisitType" DEFAULT 'IN_PERSON'::public."VisitType" NOT NULL,
    message text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Visit" OWNER TO postgres;

--
-- Name: _ConversationParticipants; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."_ConversationParticipants" (
    "A" text NOT NULL,
    "B" text NOT NULL
);


ALTER TABLE public."_ConversationParticipants" OWNER TO postgres;

--
-- Name: _UserGroupMembers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."_UserGroupMembers" (
    "A" text NOT NULL,
    "B" text NOT NULL
);


ALTER TABLE public."_UserGroupMembers" OWNER TO postgres;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO postgres;

--
-- Name: coming_soon_settings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.coming_soon_settings (
    id text NOT NULL,
    page_key text NOT NULL,
    page_name text NOT NULL,
    page_type text NOT NULL,
    is_coming_soon boolean DEFAULT false NOT NULL,
    remarks text,
    route text NOT NULL,
    updated_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_by text,
    updated_by_name text
);


ALTER TABLE public.coming_soon_settings OWNER TO postgres;

--
-- Data for Name: Advertisement; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Advertisement" (id, name, "imageUrl", "targetUrl", placement, format, "isExclusive", "isActive", "displayOrder", "clickCount", "createdAt", "updatedAt", description, "isTest") FROM stdin;
4ab290f1-6656-4dfa-801f-c26552616a80	HDFC Reach Home Loans @ 8.35%	https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80	https://www.hdfcbank.com	INNER_ONLY	FULL_WIDTH	f	t	1	1	2026-10-28 10:58:07.793	2026-10-28 17:35:40.062	Instant approval on residential property loans with zero processing fees.	f
47231bfc-54a5-4925-9582-116660bb3180	Livspace Full Home Interiors - 20% Off	https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80	https://www.livspace.com	BOTH	HALF_WIDTH	f	f	3	0	2026-10-28 11:19:16.179	2026-10-28 17:35:54.732	Modular kitchens, wardrobes, and designer living room makeovers.	f
41813e53-0b5b-4c28-8c5d-a811d5b1e892	Tata Capital Business & Commercial Loans	https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80	https://www.tatacapital.com	PROPERTIES_ONLY	FULL_WIDTH	f	f	5	0	2026-10-28 11:19:16.185	2026-10-28 17:35:56.88	Commercial shop and office space leasing finance with flexible EMI.	f
ddfbb666-e8b5-431e-8b56-c30ad2ab9c62	Sobha Dream Acres - Luxury 2 & 3 BHK	https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80	https://www.sobha.com	HOME_ONLY	FULL_WIDTH	f	t	2	0	2026-10-28 11:19:16.173	2026-10-29 12:30:53.904	Premium lakefront residences in Panathur, Bengaluru. Ready to move in.	f
\.


--
-- Data for Name: AgentProfile; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."AgentProfile" (id, "userId", "companyName", "experienceYears", "licenseNumber", bio, "ratingAverage", "createdAt", "updatedAt", "isFeatured") FROM stdin;
860db551-fedf-4bfc-a401-68bda5438266	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Apex Luxury Estates Mumbai	7	MHA/RERA/2026/099	Specializing in luxury apartments and premium villas in Whitefield and Koramangala.	4.8	2026-10-17 09:49:07.222	2026-10-17 17:53:51.316	t
8cc3f03c-a23e-4ba5-9098-138128547d56	a2c93bb2-d2de-45be-9641-197372657fd6	Prime Space Advisors	5	PRM/KA/RERA/1251/310/AG/210812/000240	Helping families and corporate clients find premium commercial offices and high-end residential flats.	4.5	2026-10-17 09:49:07.224	2026-11-01 11:48:41.764	t
1323cfca-eca7-4d71-ad7a-62c4821cb9a9	c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	Property Owner	1	\N	\N	0	2026-12-13 07:38:24.171	2026-12-13 07:38:24.171	t
\.


--
-- Data for Name: Amenity; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Amenity" (id, name, icon, "createdAt") FROM stdin;
a1723f19-ff8e-4447-aebf-dde5adcbb39d	Lift	arrow-up-down	2026-10-17 09:49:07.255
9b8fe3b3-d05c-454d-a628-bfc0393569b9	Power Backup	zap	2026-10-17 09:49:07.256
e1df1d0b-b6b8-477a-94f5-8a1639d27cd3	Security	shield	2026-10-17 09:49:07.257
ff0359d2-932f-4f9b-a1aa-ddfda15fd496	CCTV	video	2026-10-17 09:49:07.257
f1d249da-c6fe-4f54-8037-940d464979b0	Gated Community	fence	2026-10-17 09:49:07.258
963626b4-c1d8-4289-8703-d3e12a60b6e4	Gym	dumbbell	2026-10-17 09:49:07.258
06ab36da-262c-4def-9078-fcd958601ae1	Swimming Pool	waves	2026-10-17 09:49:07.259
94a5abdb-7f20-4234-a9d7-23562cfe8395	Club House	door-open	2026-10-17 09:49:07.259
d6c3b5cf-0956-447e-a901-a369fbc62c20	Garden	flower2	2026-10-17 09:49:07.26
d0743e70-2a81-4bc8-aa88-0ee3f4a23849	Children's Play Area	smile	2026-10-17 09:49:07.26
1138c5d3-b50a-48e0-87ae-9869887fb7c7	Visitor Parking	parking-circle	2026-10-17 09:49:07.261
712d150e-5bba-418a-b72b-6cd1fd2d1498	Water Supply	droplet	2026-10-17 09:49:07.263
a84b4896-f4ef-44e2-aa44-fe5bab3235d7	Gas Pipeline	flame	2026-10-17 09:49:07.263
b1653d01-37e4-462c-a065-07b61cf7fb8b	Internet	wifi	2026-10-17 09:49:07.264
5567e368-44f7-4cfe-980b-b82cd236c16f	Air Conditioning	wind	2026-10-17 09:49:07.265
a4b15eaf-54b5-4a7b-95e0-404ce52e5b31	Pet Friendly	dog	2026-10-17 09:49:07.265
56600d82-baf8-4eff-aac0-62bf3ae11e41	Wheelchair Access	accessibility	2026-10-17 09:49:07.266
427785d7-b310-474f-b6e8-f21a824e3839	Fire Safety	flame-kindling	2026-10-17 09:49:07.267
0e606ca1-8fb9-4b11-9546-f2eae0600669	Rainwater Harvesting	cloud-rain	2026-10-17 09:49:07.268
d9921776-4e81-47d3-8b35-7e8baeff6eed	Solar Power	sun	2026-10-17 09:49:07.268
\.


--
-- Data for Name: AuditLog; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."AuditLog" (id, "timestamp", "userId", "userName", "userRole", action, "serviceId", "serviceName", "recordId", status, details, "ipAddress", "userAgent") FROM stdin;
94e5d949-50d0-40bb-8a0f-824848ff334f	2026-10-19 12:43:17.241	GUEST_SUBMITTER	Guest Seeker	GUEST	PROPERTY_REQUIREMENT_SUBMITTED	\N	Buying	REQ-2026-2828	SUCCESS	{"city": "Bengaluru", "code": "REQ-2026-2828", "isGuest": true, "category": "Houses", "location": "Whitefield", "subcategory": "Villa"}	::1	node
947f8e82-1ada-4eb3-90c0-336a8231e4e7	2026-10-19 12:43:54.143	GUEST_SUBMITTER	Guest Seeker	GUEST	PROPERTY_REQUIREMENT_SUBMITTED	\N	Buying	REQ-2026-5884	SUCCESS	{"city": "Bengaluru", "code": "REQ-2026-5884", "isGuest": true, "category": "Houses", "location": "Whitefield", "subcategory": "Villa"}	::1	node
bb417798-4fe2-4bd2-a59e-1cddb6ad96bb	2026-10-19 13:29:46.577	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	SERVICE_UPDATED	1d38613b-88cf-496d-9ee6-99039ebd56fa	Buying	1d38613b-88cf-496d-9ee6-99039ebd56fa	SUCCESS	{"after": {"name": "Buying", "slug": "buying", "isActive": true, "showOnHome": true, "description": "Find, verify, and purchase residential, commercial, industrial, or land properties.", "displayOrder": 1}, "before": {"name": "Buying", "slug": "buying", "isActive": true, "showOnHome": true}}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
12e4b08f-57b6-482d-843a-48aefb37e2f3	2026-10-19 13:29:52.466	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	SERVICE_DEACTIVATED	1d38613b-88cf-496d-9ee6-99039ebd56fa	Buying	\N	SUCCESS	{"isActive": false}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
3d6179d9-578d-45db-972f-db2b1928672d	2026-10-19 13:29:54.433	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	SERVICE_ACTIVATED	1d38613b-88cf-496d-9ee6-99039ebd56fa	Buying	\N	SUCCESS	{"isActive": true}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
8abf0997-a463-4f21-9aa8-81bf5927c073	2026-10-19 13:31:40.096	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_REQUIREMENT_SUBMITTED	\N	Buying	REQ-2026-9613	SUCCESS	{"city": "hublli", "code": "REQ-2026-9613", "isGuest": false, "category": "Houses", "location": "madni Colony", "subcategory": "Apartment Flat"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
bc4cac74-599d-457d-80d4-9c47681069a9	2026-10-19 13:43:52.204	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_REQUIREMENT_SUBMITTED	\N	Buying	REQ-2026-6633	SUCCESS	{"city": "hubli", "code": "REQ-2026-6633", "isGuest": false, "category": "Houses", "location": "madni colony", "subcategory": "Apartment Flat"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
9c192dc1-6d8c-4156-aa14-0cb1d83b9328	2026-10-19 13:44:56.685	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	REQUIREMENT_UPDATED	\N	Buying	REQ-2026-6633	SUCCESS	{"newStatus": "NEW", "beforeStatus": "NEW", "updatedFields": ["adminNotes"]}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
a12330b8-4639-4031-8019-67d0884ebc57	2026-10-19 13:47:06.695	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_REQUIREMENT_SUBMITTED	\N	Buying	REQ-2026-1801	SUCCESS	{"city": "Dharwad", "code": "REQ-2026-1801", "isGuest": false, "category": "Houses", "location": "Rajatgiri", "subcategory": "Bungalow"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
2c8c3a9f-5f4f-4c7a-bd09-0e1cb11c2001	2026-10-20 06:28:38.886	GUEST	Arun Kumar	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	765b0a74-f99c-48bd-99af-5fa08bc4e54c	SUCCESS	{"city": "Bangalore", "price": 16500000, "isGuest": true, "category": "House", "location": "Indiranagar", "ownerType": "Single", "subcategory": "Apartment Flat", "contactNumber": "9887766554", "hasPrivateSellingReason": false}	::1	node
f280278c-4ee2-40a6-a4cf-179033040d9b	2026-10-20 06:28:38.926	GUEST	Vikram Mehta	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	7752bd3e-eafe-41cc-83bc-16409f8053d4	SUCCESS	{"city": "Pune", "price": 45000000, "isGuest": true, "category": "Industrial", "location": "Chakan MIDC", "ownerType": "Family", "subcategory": "Industrial Building", "contactNumber": "9123456780", "hasPrivateSellingReason": false}	::1	node
a72d1f9b-31af-4b7f-a3f9-17026835863f	2026-10-20 06:29:06.18	GUEST	Arun Kumar	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	aa330a59-3794-49ed-b8d0-be06bfa8d4d7	SUCCESS	{"city": "Bangalore", "price": 16500000, "isGuest": true, "category": "House", "location": "Indiranagar", "ownerType": "Single", "subcategory": "Apartment Flat", "contactNumber": "9887766554", "hasPrivateSellingReason": false}	::1	node
9fbeeb84-0e5d-4757-b158-fc4448fd1853	2026-10-20 06:29:06.206	GUEST	Vikram Mehta	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	e434c4a9-3986-4c2e-8806-a5e5c324e8e2	SUCCESS	{"city": "Pune", "price": 45000000, "isGuest": true, "category": "Industrial", "location": "Chakan MIDC", "ownerType": "Family", "subcategory": "Industrial Building", "contactNumber": "9123456780", "hasPrivateSellingReason": false}	::1	node
5bc04f2f-a92e-4fea-9580-8bace8055a56	2026-10-20 06:29:14.574	GUEST	Arun Kumar	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	2d6987a8-c57d-49a6-941c-ae56c0f2f944	SUCCESS	{"city": "Bangalore", "price": 16500000, "isGuest": true, "category": "House", "location": "Indiranagar", "ownerType": "Single", "subcategory": "Apartment Flat", "contactNumber": "9887766554", "hasPrivateSellingReason": false}	::1	node
24c537f6-2c52-4eda-a3f0-d2f9604c6c18	2026-10-20 06:29:14.614	GUEST	Vikram Mehta	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	23eab6b9-e40f-40d3-b7a9-198d8f31726b	SUCCESS	{"city": "Pune", "price": 45000000, "isGuest": true, "category": "Industrial", "location": "Chakan MIDC", "ownerType": "Family", "subcategory": "Industrial Building", "contactNumber": "9123456780", "hasPrivateSellingReason": false}	::1	node
b7d48a6d-89c1-4986-b844-1aaa091f7c54	2026-10-20 06:29:31.6	GUEST	Arun Kumar	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	e97516a6-17a6-44f9-be56-0f5fe66dded9	SUCCESS	{"city": "Bangalore", "price": 16500000, "isGuest": true, "category": "House", "location": "Indiranagar", "ownerType": "Single", "subcategory": "Apartment Flat", "contactNumber": "9887766554", "hasPrivateSellingReason": false}	::1	node
8040c222-309d-4ff0-b36d-1f948f758005	2026-10-20 06:29:31.634	GUEST	Vikram Mehta	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	8e7e6d94-5fb4-4fc4-9825-f8b9ad8dc9ca	SUCCESS	{"city": "Pune", "price": 45000000, "isGuest": true, "category": "Industrial", "location": "Chakan MIDC", "ownerType": "Family", "subcategory": "Industrial Building", "contactNumber": "9123456780", "hasPrivateSellingReason": false}	::1	node
049c01ed-e390-4702-a3ca-9c3a45870aa5	2026-10-20 06:29:31.914	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_APPROVED	\N	Selling	e97516a6-17a6-44f9-be56-0f5fe66dded9	SUCCESS	{"newStatus": "APPROVED", "previousStatus": "PENDING_VERIFICATION"}	::1	node
11f381d4-65c2-46ab-8d21-0556152418d8	2026-10-20 06:29:31.953	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_PUBLISHED	\N	Selling	e97516a6-17a6-44f9-be56-0f5fe66dded9	SUCCESS	{"newStatus": "ACTIVE", "previousStatus": "APPROVED"}	::1	node
c3e329f6-85b8-488e-a87b-a4372a46b06d	2026-10-20 06:30:16.139	GUEST	Arun Kumar	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	e7df1086-0bfe-4022-9b10-f573af9bd210	SUCCESS	{"city": "Bangalore", "price": 16500000, "isGuest": true, "category": "House", "location": "Indiranagar", "ownerType": "Single", "subcategory": "Apartment Flat", "contactNumber": "9887766554", "hasPrivateSellingReason": false}	::1	node
b541ef6f-316a-498b-ac1f-40beab4dce59	2026-10-20 06:30:16.182	GUEST	Vikram Mehta	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	e236e331-87f3-4188-8a68-c8f2ac23dd96	SUCCESS	{"city": "Pune", "price": 45000000, "isGuest": true, "category": "Industrial", "location": "Chakan MIDC", "ownerType": "Family", "subcategory": "Industrial Building", "contactNumber": "9123456780", "hasPrivateSellingReason": true}	::1	node
8596d71f-e696-43a1-a991-05cfa1aa889b	2026-10-20 06:30:16.504	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_APPROVED	\N	Selling	e7df1086-0bfe-4022-9b10-f573af9bd210	SUCCESS	{"newStatus": "APPROVED", "previousStatus": "PENDING_VERIFICATION"}	::1	node
ea037069-f9cd-4361-bb14-52053702d469	2026-10-20 06:30:16.531	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_PUBLISHED	\N	Selling	e7df1086-0bfe-4022-9b10-f573af9bd210	SUCCESS	{"newStatus": "ACTIVE", "previousStatus": "APPROVED"}	::1	node
08b9068b-98c2-4b8c-968f-7cd1d76e324f	2026-10-20 06:49:07.526	GUEST	Prestige Estates	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	dfcc6e20-a52b-4a0a-b6ac-da639972cb84	SUCCESS	{"city": "Bangalore", "price": 850000000, "isGuest": true, "category": "House", "location": "Sadashivanagar", "ownerType": "Builder", "subcategory": "Villa", "contactNumber": "9988776655", "hasPrivateSellingReason": false}	::1	node
939270cb-0948-4a35-aaa6-5333e681dfcc	2026-10-20 06:49:07.577	GUEST	Suresh Gowda	GUEST	PROPERTY_SELLING_SUBMISSION	\N	Selling	a639277f-309b-461e-88a5-3ba92c42b4a0	SUCCESS	{"city": "Mysore", "price": 12000000, "isGuest": true, "category": "Lands", "location": "Vijayanagar", "ownerType": "Single", "subcategory": "Plots", "contactNumber": "9123456789", "hasPrivateSellingReason": false}	::1	node
951fc9b5-84a7-4df9-a96d-11a61747db85	2026-10-20 06:51:56.803	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_SELLING_SUBMISSION	\N	Selling	032d6f9b-4ee2-4f8c-bd20-d136ec6da79d	SUCCESS	{"city": "Hubli", "price": 10000000, "isGuest": false, "category": "House", "location": "Madni Colony", "ownerType": "Builder", "subcategory": "Apartment Flat", "contactNumber": "9876543210", "hasPrivateSellingReason": false}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
7f8a097a-d1be-4b10-80dd-e4a1efcc3f35	2026-10-20 07:33:24.278	SYSTEM	Vikram Mehta (Test Seller)	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-2026-1120 <-> 5bbe9ecc-e9af-429f-a03d-eba49b9f69c4	SUCCESS	{"buyerName": "Rajesh Kumar", "propertyId": "5bbe9ecc-e9af-429f-a03d-eba49b9f69c4", "matchReason": "Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK", "buyerContact": "9876543210", "propertyTitle": "Luxury 3 BHK Flat in Indiranagar Test Listing", "sellerContact": "9123456780", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=5bbe9ecc-e9af-429f-a03d-eba49b9f69c4", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
aaf2f247-1193-4b1e-9f74-5344e0e37647	2026-10-20 07:33:24.284	SYSTEM	Vikram Mehta (Test Seller)	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-2026-9613 <-> 5bbe9ecc-e9af-429f-a03d-eba49b9f69c4	SUCCESS	{"buyerName": "Rajesh Kumar", "propertyId": "5bbe9ecc-e9af-429f-a03d-eba49b9f69c4", "matchReason": "Category (House) • Subcategory (Apartment Flat)", "buyerContact": "9876543210", "propertyTitle": "Luxury 3 BHK Flat in Indiranagar Test Listing", "sellerContact": "9123456780", "adminAlertSent": true, "requirementCode": "REQ-2026-9613", "matchedParameters": ["Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=5bbe9ecc-e9af-429f-a03d-eba49b9f69c4", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=b0bd9bc7-df6f-4e33-b234-ff3d6661302a"}	\N	\N
29990171-b73c-4b60-9d70-1fe72b584c6b	2026-10-20 07:33:24.289	SYSTEM	Vikram Mehta (Test Seller)	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-2026-6633 <-> 5bbe9ecc-e9af-429f-a03d-eba49b9f69c4	SUCCESS	{"buyerName": "Rajesh Kumar", "propertyId": "5bbe9ecc-e9af-429f-a03d-eba49b9f69c4", "matchReason": "Category (House) • Subcategory (Apartment Flat)", "buyerContact": "9876543210", "propertyTitle": "Luxury 3 BHK Flat in Indiranagar Test Listing", "sellerContact": "9123456780", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=5bbe9ecc-e9af-429f-a03d-eba49b9f69c4", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
d1b94258-9839-488d-b27c-1e3d1bd6359d	2026-10-20 07:33:24.293	SYSTEM	Vikram Mehta (Test Seller)	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-TEST-4842 <-> 5bbe9ecc-e9af-429f-a03d-eba49b9f69c4	SUCCESS	{"buyerName": "Rahul Sharma (Test Buyer)", "propertyId": "5bbe9ecc-e9af-429f-a03d-eba49b9f69c4", "matchReason": "City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK • Budget Alignment", "buyerContact": "9876543210", "propertyTitle": "Luxury 3 BHK Flat in Indiranagar Test Listing", "sellerContact": "9123456780", "adminAlertSent": true, "requirementCode": "REQ-TEST-4842", "matchedParameters": ["City", "Location", "Category", "Subcategory", "BHK", "Budget"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=5bbe9ecc-e9af-429f-a03d-eba49b9f69c4", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=39a815b7-e3a4-4066-8fd3-298883f55e7b"}	\N	\N
971ad2a3-6560-411d-a50f-6dd34cbda479	2026-10-20 07:33:24.297	SYSTEM	Vikram Mehta (Test Seller)	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-TEST-4231 <-> 5bbe9ecc-e9af-429f-a03d-eba49b9f69c4	SUCCESS	{"buyerName": "Rahul Sharma (Test Buyer)", "propertyId": "5bbe9ecc-e9af-429f-a03d-eba49b9f69c4", "matchReason": "City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK • Budget Alignment", "buyerContact": "9876543210", "propertyTitle": "Luxury 3 BHK Flat in Indiranagar Test Listing", "sellerContact": "9123456780", "adminAlertSent": true, "requirementCode": "REQ-TEST-4231", "matchedParameters": ["City", "Location", "Category", "Subcategory", "BHK", "Budget"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=5bbe9ecc-e9af-429f-a03d-eba49b9f69c4", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c62b22ff-12a4-44b1-b9ac-e4a5f1d01baa"}	\N	\N
fa1cfc45-ca2d-4199-b61c-1ffd01e725d6	2026-10-20 07:40:41.025	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_SELLING_SUBMISSION	\N	Selling	e5acd507-d489-4a7d-aec9-08d9cc169192	SUCCESS	{"city": "hublli", "price": 10000000, "isGuest": false, "category": "House", "location": "madni colony", "ownerType": "Family", "subcategory": "Apartment Flat", "contactNumber": "9876543210", "hasPrivateSellingReason": false}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
c61e7bad-dbba-4bb2-8be6-2d47d6958b86	2026-10-20 07:40:41.115	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-TEST-4842 <-> e5acd507-d489-4a7d-aec9-08d9cc169192	SUCCESS	{"buyerName": "Rahul Sharma (Test Buyer)", "propertyId": "e5acd507-d489-4a7d-aec9-08d9cc169192", "matchReason": "Category (House) • Subcategory (Apartment Flat) • Budget Alignment", "buyerContact": "9876543210", "propertyTitle": "1 BHK Apartment Flat for Sale in madni colony, hublli", "sellerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-TEST-4842", "matchedParameters": ["Category", "Subcategory", "Budget"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e5acd507-d489-4a7d-aec9-08d9cc169192", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=39a815b7-e3a4-4066-8fd3-298883f55e7b"}	\N	\N
f73bb23d-f1ea-483b-80ae-427ad01b4abd	2026-10-20 07:40:41.163	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-2026-1120 <-> e5acd507-d489-4a7d-aec9-08d9cc169192	SUCCESS	{"buyerName": "Rajesh Kumar", "propertyId": "e5acd507-d489-4a7d-aec9-08d9cc169192", "matchReason": "Category (House) • Subcategory (Apartment Flat)", "buyerContact": "9876543210", "propertyTitle": "1 BHK Apartment Flat for Sale in madni colony, hublli", "sellerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e5acd507-d489-4a7d-aec9-08d9cc169192", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
66708070-b6a8-47fc-bd9e-667a13d665dc	2026-10-20 07:40:41.193	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-2026-9613 <-> e5acd507-d489-4a7d-aec9-08d9cc169192	SUCCESS	{"buyerName": "Rajesh Kumar", "propertyId": "e5acd507-d489-4a7d-aec9-08d9cc169192", "matchReason": "City (hublli) • Location (madni colony) • Category (House) • Subcategory (Apartment Flat) • 1 BHK", "buyerContact": "9876543210", "propertyTitle": "1 BHK Apartment Flat for Sale in madni colony, hublli", "sellerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-9613", "matchedParameters": ["City", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e5acd507-d489-4a7d-aec9-08d9cc169192", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=b0bd9bc7-df6f-4e33-b234-ff3d6661302a"}	\N	\N
b346fa1f-5967-4394-b9cc-06f5f608232c	2026-10-20 07:40:41.226	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-2026-6633 <-> e5acd507-d489-4a7d-aec9-08d9cc169192	SUCCESS	{"buyerName": "Rajesh Kumar", "propertyId": "e5acd507-d489-4a7d-aec9-08d9cc169192", "matchReason": "Location (madni colony) • Category (House) • Subcategory (Apartment Flat)", "buyerContact": "9876543210", "propertyTitle": "1 BHK Apartment Flat for Sale in madni colony, hublli", "sellerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Location", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e5acd507-d489-4a7d-aec9-08d9cc169192", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
3e9d042b-2b92-4ced-b903-58c1480bcc0d	2026-10-20 09:52:59.004	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_REQUIREMENT_SUBMITTED	\N	Buying	REQ-2026-8106	SUCCESS	{"city": "dharwad", "code": "REQ-2026-8106", "isGuest": false, "category": "Houses", "location": "rajatgiri", "subcategory": "Independent House"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
674a8697-2a67-4f41-8de3-414558923d23	2026-10-20 09:54:51.44	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_SELLING_SUBMISSION	\N	Selling	737aa6fb-bef3-4bf4-bb50-e27f3444d630	SUCCESS	{"city": "Dharwad", "price": 1000000, "isGuest": false, "category": "House", "location": "Rajatgiri", "ownerType": "Family", "subcategory": "Independent House", "contactNumber": "9876543210", "hasPrivateSellingReason": false}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
15de102b-bf7f-4b45-89b1-2f0924ed9e5a	2026-10-20 09:54:51.705	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-2026-1801 <-> 737aa6fb-bef3-4bf4-bb50-e27f3444d630	SUCCESS	{"buyerName": "Rajesh Kumar", "propertyId": "737aa6fb-bef3-4bf4-bb50-e27f3444d630", "matchReason": "City (Dharwad) • Location (Rajatgiri) • Category (House)", "buyerContact": "9876543210", "propertyTitle": "1 BHK Independent House for Sale in Rajatgiri, Dharwad", "sellerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1801", "matchedParameters": ["City", "Location", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=737aa6fb-bef3-4bf4-bb50-e27f3444d630", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=698f17b4-f0f5-460b-8d28-475c247af75c"}	\N	\N
95aa06f4-4742-42c7-b49a-31af17926ae3	2026-10-20 09:54:51.762	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-2026-9613 <-> 737aa6fb-bef3-4bf4-bb50-e27f3444d630	SUCCESS	{"buyerName": "Rajesh Kumar", "propertyId": "737aa6fb-bef3-4bf4-bb50-e27f3444d630", "matchReason": "Category (House) • 1 BHK", "buyerContact": "9876543210", "propertyTitle": "1 BHK Independent House for Sale in Rajatgiri, Dharwad", "sellerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-9613", "matchedParameters": ["Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=737aa6fb-bef3-4bf4-bb50-e27f3444d630", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=b0bd9bc7-df6f-4e33-b234-ff3d6661302a"}	\N	\N
264cc44b-8067-46d8-807f-96a8d42ff605	2026-10-20 09:54:51.86	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	REQUIREMENT_MET_ALERT	\N	Selling-Buying Matcher	REQ-2026-8106 <-> 737aa6fb-bef3-4bf4-bb50-e27f3444d630	SUCCESS	{"buyerName": "Rajesh Kumar", "propertyId": "737aa6fb-bef3-4bf4-bb50-e27f3444d630", "matchReason": "City (Dharwad) • Location (Rajatgiri) • Category (House) • Subcategory (Independent House) • 1 BHK", "buyerContact": "9876543210", "propertyTitle": "1 BHK Independent House for Sale in Rajatgiri, Dharwad", "sellerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["City", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=737aa6fb-bef3-4bf4-bb50-e27f3444d630", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
f7ae9432-eb42-467f-a63f-3817fd4e4080	2026-10-20 15:27:29.444	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	PROPERTY_REQUIREMENT_SUBMITTED	\N	Leasing	REQ-2026-3255	SUCCESS	{"city": "hubli", "code": "REQ-2026-3255", "isGuest": false, "category": "House", "location": "madni", "subcategory": "Apartment Flat"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
e71a006a-1131-4b7d-bcfe-f116069b25c3	2026-10-20 13:54:46.136	SYSTEM	Mr. Ramesh (Owner)	SELLER	RENTING_REQUIREMENT_MET_ALERT	\N	Renting Matcher	REQ-RENT-86039 <-> 9a0ffc1b-b019-47be-b176-e2f84d631dda	SUCCESS	{"service": "Renting", "propertyId": "9a0ffc1b-b019-47be-b176-e2f84d631dda", "seekerName": "Anita Sharma (Seeker)", "matchReason": "Service (Renting) • City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK • Monthly Rent Match", "ownerContact": "9876543210", "propertyTitle": "3 BHK Luxury Flat in Indiranagar [Test 86039]", "seekerContact": "9123456780", "adminAlertSent": true, "requirementCode": "REQ-RENT-86039", "matchedParameters": ["Service", "City", "Location", "Category", "Subcategory", "BHK", "Rental Budget"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=9a0ffc1b-b019-47be-b176-e2f84d631dda", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c3390b46-841c-4810-9641-2517ea7c8def"}	\N	\N
e726b93c-baa4-483f-a182-94bea83999a7	2026-10-20 13:55:08.182	SYSTEM	Apex Properties Ltd	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-LEASE-COMM-08135 <-> 15fd5cb6-962d-4b40-aa13-ab566d18dd7f	SUCCESS	{"service": "Leasing", "propertyId": "15fd5cb6-962d-4b40-aa13-ab566d18dd7f", "seekerName": "Retail Group Seeker", "matchReason": "Service (Leasing) • City (Bangalore) • Location (MG Road) • Category (Commercial) • Subcategory (Complex) • Lease Amount Match", "ownerContact": "9811223344", "propertyTitle": "Commercial Complex on MG Road [Test 08135]", "seekerContact": "9722334455", "adminAlertSent": true, "requirementCode": "REQ-LEASE-COMM-08135", "matchedParameters": ["Service", "City", "Location", "Category", "Subcategory", "Lease Budget"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=15fd5cb6-962d-4b40-aa13-ab566d18dd7f", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=61ae90e9-d8e6-4e2c-87f1-593caef2592b"}	\N	\N
4ccf5b23-4840-406a-8059-0eeb1d173304	2026-10-20 14:33:07.227	a2c93bb2-d2de-45be-9641-197372657fd6	Kavita Jain	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8169 <-> dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	SUCCESS	{"service": "Buying", "propertyId": "dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • City (Bengaluru) • 4 BHK", "ownerContact": "9845678901", "propertyTitle": "4 BHK CO LIVING in Jayanagar", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8169", "matchedParameters": ["Service", "City", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8204e2e2-e8a5-4db7-9da5-2d4330193ad9"}	\N	\N
602b9d45-0b59-41ff-b3d1-4f962028e84f	2026-10-20 14:33:07.269	a2c93bb2-d2de-45be-9641-197372657fd6	Kavita Jain	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-7898 <-> dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	SUCCESS	{"service": "Buying", "propertyId": "dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • City (Bengaluru) • 4 BHK", "ownerContact": "9845678901", "propertyTitle": "4 BHK CO LIVING in Jayanagar", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-7898", "matchedParameters": ["Service", "City", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=72f2237e-22e8-4f14-a31c-a50f5e3d5788"}	\N	\N
72b28a91-39b9-4dd7-8c11-397d9f3844ce	2026-10-20 14:33:07.3	a2c93bb2-d2de-45be-9641-197372657fd6	Kavita Jain	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-9255 <-> dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	SUCCESS	{"service": "Buying", "propertyId": "dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • City (Bengaluru) • 4 BHK", "ownerContact": "9845678901", "propertyTitle": "4 BHK CO LIVING in Jayanagar", "seekerContact": "9988771122", "adminAlertSent": true, "requirementCode": "REQ-2026-9255", "matchedParameters": ["Service", "City", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=87ceb9fc-fa58-4968-81af-786f4e7e96b2"}	\N	\N
c61755ec-d13d-4eeb-89d0-1b92065e5cdf	2026-10-20 14:33:07.346	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-7898 <-> 2dee3cf6-e277-42a7-bd0a-26251085c2f8	SUCCESS	{"service": "Buying", "propertyId": "2dee3cf6-e277-42a7-bd0a-26251085c2f8", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • City (Bengaluru) • Location (Sarjapur Road)", "ownerContact": "9823456789", "propertyTitle": "Luxurious 3 BHK Villa in Sarjapur Road", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-7898", "matchedParameters": ["Service", "City", "Location"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2dee3cf6-e277-42a7-bd0a-26251085c2f8", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=72f2237e-22e8-4f14-a31c-a50f5e3d5788"}	\N	\N
a4c15e48-8e1c-4d9e-b4f3-79a4e3e0eff4	2026-10-20 14:33:07.366	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1120 <-> 2dee3cf6-e277-42a7-bd0a-26251085c2f8	SUCCESS	{"service": "Buying", "propertyId": "2dee3cf6-e277-42a7-bd0a-26251085c2f8", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • City (Bengaluru) • 3 BHK", "ownerContact": "9823456789", "propertyTitle": "Luxurious 3 BHK Villa in Sarjapur Road", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Service", "City", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2dee3cf6-e277-42a7-bd0a-26251085c2f8", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
91801663-bc88-4ee6-93df-52bc74603449	2026-10-20 14:33:07.393	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8169 <-> 2dee3cf6-e277-42a7-bd0a-26251085c2f8	SUCCESS	{"service": "Buying", "propertyId": "2dee3cf6-e277-42a7-bd0a-26251085c2f8", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • City (Bengaluru) • Location (Sarjapur Road)", "ownerContact": "9823456789", "propertyTitle": "Luxurious 3 BHK Villa in Sarjapur Road", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8169", "matchedParameters": ["Service", "City", "Location"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2dee3cf6-e277-42a7-bd0a-26251085c2f8", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8204e2e2-e8a5-4db7-9da5-2d4330193ad9"}	\N	\N
73eac0fb-e16c-4351-a34e-dedc0ee2d820	2026-10-20 15:58:53.106	guest	Anand Host	GUEST	PG_SHARING_PROPERTY_SUBMITTED	\N	PG / Sharing	f294a65f-c25d-40f3-9b0b-53db89a4e756	SUCCESS	{"bhk": 2, "city": "Dharwad", "price": 8000, "service": "PG / Sharing", "category": "House", "location": "Rajatgiri", "subcategory": "Apartment Flat", "fixedDeposit": 16000, "pricingBasis": "Per Person", "matchedRequirementsCount": 0}	::1	node
70431c55-53bb-477c-bef8-d3ee4cf025ef	2026-10-20 14:33:07.446	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1120 <-> f69cb9bd-ee8f-4788-91cd-5c1d032da04f	SUCCESS	{"service": "Buying", "propertyId": "f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • City (Bengaluru) • 3 BHK", "ownerContact": "9823456789", "propertyTitle": "3 BHK INDEPENDENT HOUSE in Marathahalli", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Service", "City", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
adb1423c-847f-46d1-9823-2794ef649e90	2026-10-20 14:33:07.587	a2c93bb2-d2de-45be-9641-197372657fd6	Kavita Jain	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-7898 <-> 79836a59-4ee9-47d5-846f-1742fb05aee6	SUCCESS	{"service": "Buying", "propertyId": "79836a59-4ee9-47d5-846f-1742fb05aee6", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • City (Bengaluru) • 4 BHK", "ownerContact": "9845678901", "propertyTitle": "4 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-7898", "matchedParameters": ["Service", "City", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=79836a59-4ee9-47d5-846f-1742fb05aee6", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=72f2237e-22e8-4f14-a31c-a50f5e3d5788"}	\N	\N
ffdcef7d-7d92-4784-8eb1-a5bac8588bb3	2026-10-20 14:33:07.614	a2c93bb2-d2de-45be-9641-197372657fd6	Kavita Jain	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-9255 <-> 79836a59-4ee9-47d5-846f-1742fb05aee6	SUCCESS	{"service": "Buying", "propertyId": "79836a59-4ee9-47d5-846f-1742fb05aee6", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • City (Bengaluru) • 4 BHK", "ownerContact": "9845678901", "propertyTitle": "4 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9988771122", "adminAlertSent": true, "requirementCode": "REQ-2026-9255", "matchedParameters": ["Service", "City", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=79836a59-4ee9-47d5-846f-1742fb05aee6", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=87ceb9fc-fa58-4968-81af-786f4e7e96b2"}	\N	\N
e418d344-ee59-4e23-b096-b9abb2979ca4	2026-10-20 14:33:07.664	a2c93bb2-d2de-45be-9641-197372657fd6	Kavita Jain	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8169 <-> 79836a59-4ee9-47d5-846f-1742fb05aee6	SUCCESS	{"service": "Buying", "propertyId": "79836a59-4ee9-47d5-846f-1742fb05aee6", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • City (Bengaluru) • 4 BHK", "ownerContact": "9845678901", "propertyTitle": "4 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8169", "matchedParameters": ["Service", "City", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=79836a59-4ee9-47d5-846f-1742fb05aee6", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8204e2e2-e8a5-4db7-9da5-2d4330193ad9"}	\N	\N
ee6f9b7b-ac6d-4df9-8089-11bc1e23f939	2026-10-20 14:33:07.76	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-5323 <-> 951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	SUCCESS	{"service": "Buying", "propertyId": "951dd90a-cc1e-46cc-acc5-54a8fc9aa79c", "seekerName": "Ananya Reddy", "matchReason": "Service (Buying) • City (Hyderabad) • Facing (NORTH)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9123456780", "adminAlertSent": true, "requirementCode": "REQ-2026-5323", "matchedParameters": ["Service", "City", "Facing"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=951dd90a-cc1e-46cc-acc5-54a8fc9aa79c", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=101be602-e1ac-4051-b885-1e67f48f3c96"}	\N	\N
4f1a1efb-0cd5-41f3-b876-0cafb21fc8da	2026-10-20 14:33:07.788	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-3012 <-> 951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	SUCCESS	{"service": "Buying", "propertyId": "951dd90a-cc1e-46cc-acc5-54a8fc9aa79c", "seekerName": "Ananya Reddy", "matchReason": "Service (Buying) • City (Hyderabad) • Facing (NORTH)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9123456780", "adminAlertSent": true, "requirementCode": "REQ-2026-3012", "matchedParameters": ["Service", "City", "Facing"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=951dd90a-cc1e-46cc-acc5-54a8fc9aa79c", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=393ab493-817d-4aa5-bbfe-ceced156f17d"}	\N	\N
9d45676e-66a4-424f-b50f-3996eb48c1a7	2026-10-20 14:33:07.988	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-TEST-4842 <-> 765b0a74-f99c-48bd-99af-5fa08bc4e54c	SUCCESS	{"service": "Buying", "propertyId": "765b0a74-f99c-48bd-99af-5fa08bc4e54c", "seekerName": "Rahul Sharma (Test Buyer)", "matchReason": "Service (Buying) • City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-TEST-4842", "matchedParameters": ["Service", "City", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=765b0a74-f99c-48bd-99af-5fa08bc4e54c", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=39a815b7-e3a4-4066-8fd3-298883f55e7b"}	\N	\N
0efd7d2f-9add-4fa3-83c5-9446f8502557	2026-10-20 14:33:08.02	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1120 <-> 765b0a74-f99c-48bd-99af-5fa08bc4e54c	SUCCESS	{"service": "Buying", "propertyId": "765b0a74-f99c-48bd-99af-5fa08bc4e54c", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Service", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=765b0a74-f99c-48bd-99af-5fa08bc4e54c", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
a83bea3e-9e28-4790-9560-8124cf1b5c91	2026-10-20 15:59:01.439	GUEST_SUBMITTER	Ramesh Student	GUEST	PROPERTY_REQUIREMENT_SUBMITTED	\N	PG / Sharing	REQ-2026-3338	SUCCESS	{"city": "Dharwad", "code": "REQ-2026-3338", "isGuest": true, "category": "House", "location": "Rajatgiri", "subcategory": "Apartment Flat"}	::1	node
fb46117e-659d-44b0-860b-4f6322cd96cf	2026-10-28 06:36:46.549	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Maintenance	cs-maintenance	SUCCESS	{"pageKey": "maintenance", "remarks": "Test Suite Reset", "pageName": "Maintenance", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.548Z", "previousStatus": "OFF"}	\N	\N
4eca1642-5358-4ee9-9964-924071119dd5	2026-10-20 14:33:08.042	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-9613 <-> 765b0a74-f99c-48bd-99af-5fa08bc4e54c	SUCCESS	{"service": "Buying", "propertyId": "765b0a74-f99c-48bd-99af-5fa08bc4e54c", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-9613", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=765b0a74-f99c-48bd-99af-5fa08bc4e54c", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=b0bd9bc7-df6f-4e33-b234-ff3d6661302a"}	\N	\N
eff14b3c-d4ec-4938-b904-3da1daf1eddf	2026-10-20 14:33:08.058	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 765b0a74-f99c-48bd-99af-5fa08bc4e54c	SUCCESS	{"service": "Buying", "propertyId": "765b0a74-f99c-48bd-99af-5fa08bc4e54c", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=765b0a74-f99c-48bd-99af-5fa08bc4e54c", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
2d337cbf-fac1-419a-b0e8-c3857342408d	2026-10-20 14:33:08.092	SYSTEM	Vikram Mehta	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-3380 <-> 7752bd3e-eafe-41cc-83bc-16409f8053d4	SUCCESS	{"service": "Buying", "propertyId": "7752bd3e-eafe-41cc-83bc-16409f8053d4", "seekerName": "Vikram Logistics", "matchReason": "Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)", "ownerContact": "9123456780", "propertyTitle": "Industrial Building for Sale in Chakan MIDC, Pune", "seekerContact": "9811223344", "adminAlertSent": true, "requirementCode": "REQ-2026-3380", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=7752bd3e-eafe-41cc-83bc-16409f8053d4", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=9b370107-cdc2-4a7c-a984-e1c0dd418a84"}	\N	\N
72d70279-8532-460f-adfb-4bf033ffd3b4	2026-10-20 14:33:08.113	SYSTEM	Vikram Mehta	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-7052 <-> 7752bd3e-eafe-41cc-83bc-16409f8053d4	SUCCESS	{"service": "Buying", "propertyId": "7752bd3e-eafe-41cc-83bc-16409f8053d4", "seekerName": "Vikram Logistics", "matchReason": "Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)", "ownerContact": "9123456780", "propertyTitle": "Industrial Building for Sale in Chakan MIDC, Pune", "seekerContact": "9811223344", "adminAlertSent": true, "requirementCode": "REQ-2026-7052", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=7752bd3e-eafe-41cc-83bc-16409f8053d4", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=988d090e-fc17-4f7a-af10-4f282409ed0c"}	\N	\N
1f79837e-bfcd-4f50-b410-5007b885f0fc	2026-10-20 14:33:08.15	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-TEST-4842 <-> aa330a59-3794-49ed-b8d0-be06bfa8d4d7	SUCCESS	{"service": "Buying", "propertyId": "aa330a59-3794-49ed-b8d0-be06bfa8d4d7", "seekerName": "Rahul Sharma (Test Buyer)", "matchReason": "Service (Buying) • City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-TEST-4842", "matchedParameters": ["Service", "City", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=aa330a59-3794-49ed-b8d0-be06bfa8d4d7", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=39a815b7-e3a4-4066-8fd3-298883f55e7b"}	\N	\N
24ca13c4-df84-4abd-9807-23f01f16e5d2	2026-10-20 14:33:08.166	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1120 <-> aa330a59-3794-49ed-b8d0-be06bfa8d4d7	SUCCESS	{"service": "Buying", "propertyId": "aa330a59-3794-49ed-b8d0-be06bfa8d4d7", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Service", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=aa330a59-3794-49ed-b8d0-be06bfa8d4d7", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
cb5af9d7-e463-4f6d-ac5f-e8ecac2383eb	2026-10-20 14:33:08.187	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-9613 <-> aa330a59-3794-49ed-b8d0-be06bfa8d4d7	SUCCESS	{"service": "Buying", "propertyId": "aa330a59-3794-49ed-b8d0-be06bfa8d4d7", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-9613", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=aa330a59-3794-49ed-b8d0-be06bfa8d4d7", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=b0bd9bc7-df6f-4e33-b234-ff3d6661302a"}	\N	\N
900dda66-f16c-4045-a0fd-b58d4da98911	2026-10-20 14:33:08.208	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> aa330a59-3794-49ed-b8d0-be06bfa8d4d7	SUCCESS	{"service": "Buying", "propertyId": "aa330a59-3794-49ed-b8d0-be06bfa8d4d7", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=aa330a59-3794-49ed-b8d0-be06bfa8d4d7", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
c7b85df9-a02d-44fd-8be4-bf39bef391d4	2026-10-28 06:36:46.441	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Home Page	cs-home	SUCCESS	{"pageKey": "home", "remarks": "Test Suite Reset", "pageName": "Home Page", "pageType": "Home Page", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.439Z", "previousStatus": "OFF"}	\N	\N
3934a6d2-a024-4ee0-9076-7fcd7827198d	2026-10-20 14:33:08.261	SYSTEM	Vikram Mehta	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-3380 <-> e434c4a9-3986-4c2e-8806-a5e5c324e8e2	SUCCESS	{"service": "Buying", "propertyId": "e434c4a9-3986-4c2e-8806-a5e5c324e8e2", "seekerName": "Vikram Logistics", "matchReason": "Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)", "ownerContact": "9123456780", "propertyTitle": "Industrial Building for Sale in Chakan MIDC, Pune", "seekerContact": "9811223344", "adminAlertSent": true, "requirementCode": "REQ-2026-3380", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e434c4a9-3986-4c2e-8806-a5e5c324e8e2", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=9b370107-cdc2-4a7c-a984-e1c0dd418a84"}	\N	\N
7cc128a1-dba5-4a50-b195-5c2efd36987a	2026-10-20 14:33:08.283	SYSTEM	Vikram Mehta	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-7052 <-> e434c4a9-3986-4c2e-8806-a5e5c324e8e2	SUCCESS	{"service": "Buying", "propertyId": "e434c4a9-3986-4c2e-8806-a5e5c324e8e2", "seekerName": "Vikram Logistics", "matchReason": "Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)", "ownerContact": "9123456780", "propertyTitle": "Industrial Building for Sale in Chakan MIDC, Pune", "seekerContact": "9811223344", "adminAlertSent": true, "requirementCode": "REQ-2026-7052", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e434c4a9-3986-4c2e-8806-a5e5c324e8e2", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=988d090e-fc17-4f7a-af10-4f282409ed0c"}	\N	\N
7927bb32-d924-40a5-b0f2-319981d4ccfc	2026-10-20 14:33:08.314	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-TEST-4842 <-> 2d6987a8-c57d-49a6-941c-ae56c0f2f944	SUCCESS	{"service": "Buying", "propertyId": "2d6987a8-c57d-49a6-941c-ae56c0f2f944", "seekerName": "Rahul Sharma (Test Buyer)", "matchReason": "Service (Buying) • City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-TEST-4842", "matchedParameters": ["Service", "City", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2d6987a8-c57d-49a6-941c-ae56c0f2f944", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=39a815b7-e3a4-4066-8fd3-298883f55e7b"}	\N	\N
fd5d00dd-0011-461a-a4f3-34e737dd1b3f	2026-10-20 14:33:08.336	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1120 <-> 2d6987a8-c57d-49a6-941c-ae56c0f2f944	SUCCESS	{"service": "Buying", "propertyId": "2d6987a8-c57d-49a6-941c-ae56c0f2f944", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Service", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2d6987a8-c57d-49a6-941c-ae56c0f2f944", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
d8305f00-d067-4a5d-aecd-dc04186e6dff	2026-10-20 14:33:08.366	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-9613 <-> 2d6987a8-c57d-49a6-941c-ae56c0f2f944	SUCCESS	{"service": "Buying", "propertyId": "2d6987a8-c57d-49a6-941c-ae56c0f2f944", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-9613", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2d6987a8-c57d-49a6-941c-ae56c0f2f944", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=b0bd9bc7-df6f-4e33-b234-ff3d6661302a"}	\N	\N
91baa145-60c6-4b36-878c-8f1acac89e2e	2026-10-20 14:33:08.394	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 2d6987a8-c57d-49a6-941c-ae56c0f2f944	SUCCESS	{"service": "Buying", "propertyId": "2d6987a8-c57d-49a6-941c-ae56c0f2f944", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2d6987a8-c57d-49a6-941c-ae56c0f2f944", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
67429d2c-d474-44fa-9e4c-771058e51739	2026-10-20 14:33:08.427	SYSTEM	Vikram Mehta	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-3380 <-> 23eab6b9-e40f-40d3-b7a9-198d8f31726b	SUCCESS	{"service": "Buying", "propertyId": "23eab6b9-e40f-40d3-b7a9-198d8f31726b", "seekerName": "Vikram Logistics", "matchReason": "Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)", "ownerContact": "9123456780", "propertyTitle": "Industrial Building for Sale in Chakan MIDC, Pune", "seekerContact": "9811223344", "adminAlertSent": true, "requirementCode": "REQ-2026-3380", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=23eab6b9-e40f-40d3-b7a9-198d8f31726b", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=9b370107-cdc2-4a7c-a984-e1c0dd418a84"}	\N	\N
5455bd21-74d2-4f32-ac3c-159f70de1da0	2026-10-20 14:33:08.45	SYSTEM	Vikram Mehta	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-7052 <-> 23eab6b9-e40f-40d3-b7a9-198d8f31726b	SUCCESS	{"service": "Buying", "propertyId": "23eab6b9-e40f-40d3-b7a9-198d8f31726b", "seekerName": "Vikram Logistics", "matchReason": "Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)", "ownerContact": "9123456780", "propertyTitle": "Industrial Building for Sale in Chakan MIDC, Pune", "seekerContact": "9811223344", "adminAlertSent": true, "requirementCode": "REQ-2026-7052", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=23eab6b9-e40f-40d3-b7a9-198d8f31726b", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=988d090e-fc17-4f7a-af10-4f282409ed0c"}	\N	\N
1afddc61-d690-4fd9-b893-605102813b6a	2026-10-28 06:36:46.477	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Buying	cs-buying	SUCCESS	{"pageKey": "buying", "remarks": "Test Suite Reset", "pageName": "Buying", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.475Z", "previousStatus": "OFF"}	\N	\N
f04ccd29-d3a3-4bb2-8ebe-f8b74df22a00	2026-10-20 14:33:08.49	SYSTEM	Vikram Mehta	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-3380 <-> 8e7e6d94-5fb4-4fc4-9825-f8b9ad8dc9ca	SUCCESS	{"service": "Buying", "propertyId": "8e7e6d94-5fb4-4fc4-9825-f8b9ad8dc9ca", "seekerName": "Vikram Logistics", "matchReason": "Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)", "ownerContact": "9123456780", "propertyTitle": "Industrial Building for Sale in Chakan MIDC, Pune", "seekerContact": "9811223344", "adminAlertSent": true, "requirementCode": "REQ-2026-3380", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=8e7e6d94-5fb4-4fc4-9825-f8b9ad8dc9ca", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=9b370107-cdc2-4a7c-a984-e1c0dd418a84"}	\N	\N
cfc74725-805c-4832-b012-b72c1b1bcdea	2026-10-20 14:33:08.51	SYSTEM	Vikram Mehta	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-7052 <-> 8e7e6d94-5fb4-4fc4-9825-f8b9ad8dc9ca	SUCCESS	{"service": "Buying", "propertyId": "8e7e6d94-5fb4-4fc4-9825-f8b9ad8dc9ca", "seekerName": "Vikram Logistics", "matchReason": "Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)", "ownerContact": "9123456780", "propertyTitle": "Industrial Building for Sale in Chakan MIDC, Pune", "seekerContact": "9811223344", "adminAlertSent": true, "requirementCode": "REQ-2026-7052", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=8e7e6d94-5fb4-4fc4-9825-f8b9ad8dc9ca", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=988d090e-fc17-4f7a-af10-4f282409ed0c"}	\N	\N
c09b44cd-ca5c-4bca-ac50-0114d585e8b7	2026-10-20 14:33:08.542	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-TEST-4842 <-> e97516a6-17a6-44f9-be56-0f5fe66dded9	SUCCESS	{"service": "Buying", "propertyId": "e97516a6-17a6-44f9-be56-0f5fe66dded9", "seekerName": "Rahul Sharma (Test Buyer)", "matchReason": "Service (Buying) • City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-TEST-4842", "matchedParameters": ["Service", "City", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e97516a6-17a6-44f9-be56-0f5fe66dded9", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=39a815b7-e3a4-4066-8fd3-298883f55e7b"}	\N	\N
b0d41702-23c4-4863-9011-fec8e40c47cd	2026-10-20 14:33:08.562	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1120 <-> e97516a6-17a6-44f9-be56-0f5fe66dded9	SUCCESS	{"service": "Buying", "propertyId": "e97516a6-17a6-44f9-be56-0f5fe66dded9", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Service", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e97516a6-17a6-44f9-be56-0f5fe66dded9", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
d05902b3-1000-4ced-ba89-f78ed65557d5	2026-10-20 14:33:08.584	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-9613 <-> e97516a6-17a6-44f9-be56-0f5fe66dded9	SUCCESS	{"service": "Buying", "propertyId": "e97516a6-17a6-44f9-be56-0f5fe66dded9", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-9613", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e97516a6-17a6-44f9-be56-0f5fe66dded9", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=b0bd9bc7-df6f-4e33-b234-ff3d6661302a"}	\N	\N
4c1166d1-1fb4-4373-8c73-238e5e6d3069	2026-10-20 14:33:08.614	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> e97516a6-17a6-44f9-be56-0f5fe66dded9	SUCCESS	{"service": "Buying", "propertyId": "e97516a6-17a6-44f9-be56-0f5fe66dded9", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e97516a6-17a6-44f9-be56-0f5fe66dded9", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
cd45dfce-542b-4b41-8dc8-039e7fef2cd0	2026-10-20 14:33:08.654	SYSTEM	Vikram Mehta	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-3380 <-> e236e331-87f3-4188-8a68-c8f2ac23dd96	SUCCESS	{"service": "Buying", "propertyId": "e236e331-87f3-4188-8a68-c8f2ac23dd96", "seekerName": "Vikram Logistics", "matchReason": "Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)", "ownerContact": "9123456780", "propertyTitle": "Industrial Building for Sale in Chakan MIDC, Pune", "seekerContact": "9811223344", "adminAlertSent": true, "requirementCode": "REQ-2026-3380", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e236e331-87f3-4188-8a68-c8f2ac23dd96", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=9b370107-cdc2-4a7c-a984-e1c0dd418a84"}	\N	\N
8b1ddc31-9d11-4efc-9567-29b52b1ef7fc	2026-10-20 14:33:08.683	SYSTEM	Vikram Mehta	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-7052 <-> e236e331-87f3-4188-8a68-c8f2ac23dd96	SUCCESS	{"service": "Buying", "propertyId": "e236e331-87f3-4188-8a68-c8f2ac23dd96", "seekerName": "Vikram Logistics", "matchReason": "Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)", "ownerContact": "9123456780", "propertyTitle": "Industrial Building for Sale in Chakan MIDC, Pune", "seekerContact": "9811223344", "adminAlertSent": true, "requirementCode": "REQ-2026-7052", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e236e331-87f3-4188-8a68-c8f2ac23dd96", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=988d090e-fc17-4f7a-af10-4f282409ed0c"}	\N	\N
4e10ea24-55a1-40ea-8b41-11e6200ead7a	2026-10-28 06:36:46.493	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Selling	cs-selling	SUCCESS	{"pageKey": "selling", "remarks": "Test Suite Reset", "pageName": "Selling", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.491Z", "previousStatus": "OFF"}	\N	\N
f7772569-9cf9-4910-8ab4-bc9979378b60	2026-10-20 14:33:08.714	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-TEST-4842 <-> e7df1086-0bfe-4022-9b10-f573af9bd210	SUCCESS	{"service": "Buying", "propertyId": "e7df1086-0bfe-4022-9b10-f573af9bd210", "seekerName": "Rahul Sharma (Test Buyer)", "matchReason": "Service (Buying) • City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-TEST-4842", "matchedParameters": ["Service", "City", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e7df1086-0bfe-4022-9b10-f573af9bd210", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=39a815b7-e3a4-4066-8fd3-298883f55e7b"}	\N	\N
efa3c601-5062-476a-bfee-598b97af0b75	2026-10-20 14:33:08.739	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1120 <-> e7df1086-0bfe-4022-9b10-f573af9bd210	SUCCESS	{"service": "Buying", "propertyId": "e7df1086-0bfe-4022-9b10-f573af9bd210", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Service", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e7df1086-0bfe-4022-9b10-f573af9bd210", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
982df8c9-582f-41b5-9ed6-13c4767aa51f	2026-10-20 14:33:08.775	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-9613 <-> e7df1086-0bfe-4022-9b10-f573af9bd210	SUCCESS	{"service": "Buying", "propertyId": "e7df1086-0bfe-4022-9b10-f573af9bd210", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-9613", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e7df1086-0bfe-4022-9b10-f573af9bd210", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=b0bd9bc7-df6f-4e33-b234-ff3d6661302a"}	\N	\N
d56d6416-8846-47a4-a832-e6f2ac4365ef	2026-10-20 14:33:08.793	SYSTEM	Arun Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> e7df1086-0bfe-4022-9b10-f573af9bd210	SUCCESS	{"service": "Buying", "propertyId": "e7df1086-0bfe-4022-9b10-f573af9bd210", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9887766554", "propertyTitle": "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e7df1086-0bfe-4022-9b10-f573af9bd210", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
dfdf0ad9-5249-43bd-bc67-1ae864ce1549	2026-10-20 14:33:08.819	SYSTEM	Prestige Estates	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-7898 <-> dfcc6e20-a52b-4a0a-b6ac-da639972cb84	SUCCESS	{"service": "Buying", "propertyId": "dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • Category (House) • Subcategory (Villa)", "ownerContact": "9988776655", "propertyTitle": "3 BHK Villa for Sale in Sadashivanagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-7898", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=72f2237e-22e8-4f14-a31c-a50f5e3d5788"}	\N	\N
ce3ce731-a378-4ee1-9a28-85384058a81c	2026-10-20 14:33:08.844	SYSTEM	Prestige Estates	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-2828 <-> dfcc6e20-a52b-4a0a-b6ac-da639972cb84	SUCCESS	{"service": "Buying", "propertyId": "dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "seekerName": "Guest Seeker", "matchReason": "Service (Buying) • Category (House) • Subcategory (Villa)", "ownerContact": "9988776655", "propertyTitle": "3 BHK Villa for Sale in Sadashivanagar, Bangalore", "seekerContact": "9988776655", "adminAlertSent": true, "requirementCode": "REQ-2026-2828", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=3ef821e1-8a97-4cf7-9dd3-f4027c64c3cb"}	\N	\N
249b923a-e773-47e3-9333-1d0403ea8b6e	2026-10-20 14:33:08.869	SYSTEM	Prestige Estates	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-5884 <-> dfcc6e20-a52b-4a0a-b6ac-da639972cb84	SUCCESS	{"service": "Buying", "propertyId": "dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "seekerName": "Guest Seeker", "matchReason": "Service (Buying) • Category (House) • Subcategory (Villa)", "ownerContact": "9988776655", "propertyTitle": "3 BHK Villa for Sale in Sadashivanagar, Bangalore", "seekerContact": "9988776655", "adminAlertSent": true, "requirementCode": "REQ-2026-5884", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=a06ea811-de0e-4f26-9a0b-24e6d4e6f193"}	\N	\N
9fa78a8e-5527-4cb4-ad41-b026a29004bc	2026-10-20 14:33:08.895	SYSTEM	Prestige Estates	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-TEST-4842 <-> dfcc6e20-a52b-4a0a-b6ac-da639972cb84	SUCCESS	{"service": "Buying", "propertyId": "dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "seekerName": "Rahul Sharma (Test Buyer)", "matchReason": "Service (Buying) • City (Bangalore) • Category (House) • 3 BHK", "ownerContact": "9988776655", "propertyTitle": "3 BHK Villa for Sale in Sadashivanagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-TEST-4842", "matchedParameters": ["Service", "City", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=39a815b7-e3a4-4066-8fd3-298883f55e7b"}	\N	\N
8070e539-75c2-4446-ba47-2529795faaf0	2026-10-28 06:36:46.508	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Renting	cs-renting	SUCCESS	{"pageKey": "renting", "remarks": "Test Suite Reset", "pageName": "Renting", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.507Z", "previousStatus": "OFF"}	\N	\N
5af61f57-4f6e-4390-998f-964af4fe7f9a	2026-10-28 06:36:46.523	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Leasing	cs-leasing	SUCCESS	{"pageKey": "leasing", "remarks": "Test Suite Reset", "pageName": "Leasing", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.521Z", "previousStatus": "OFF"}	\N	\N
cbe33b8a-4c67-4e2c-b799-348c19f925f1	2026-10-20 14:33:08.911	SYSTEM	Prestige Estates	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1120 <-> dfcc6e20-a52b-4a0a-b6ac-da639972cb84	SUCCESS	{"service": "Buying", "propertyId": "dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 3 BHK", "ownerContact": "9988776655", "propertyTitle": "3 BHK Villa for Sale in Sadashivanagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
05b66f00-b4c5-4718-a6aa-8666a9edaf95	2026-10-20 14:33:08.928	SYSTEM	Prestige Estates	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8169 <-> dfcc6e20-a52b-4a0a-b6ac-da639972cb84	SUCCESS	{"service": "Buying", "propertyId": "dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • Category (House) • Subcategory (Villa)", "ownerContact": "9988776655", "propertyTitle": "3 BHK Villa for Sale in Sadashivanagar, Bangalore", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8169", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=dfcc6e20-a52b-4a0a-b6ac-da639972cb84", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8204e2e2-e8a5-4db7-9da5-2d4330193ad9"}	\N	\N
4371e500-078e-4a47-91f2-0b4199556c80	2026-10-20 14:33:08.959	SYSTEM	Suresh Gowda	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-5323 <-> a639277f-309b-461e-88a5-3ba92c42b4a0	SUCCESS	{"service": "Buying", "propertyId": "a639277f-309b-461e-88a5-3ba92c42b4a0", "seekerName": "Ananya Reddy", "matchReason": "Service (Buying) • Category (Lands) • Subcategory (Plots) • Size (40x60)", "ownerContact": "9123456789", "propertyTitle": "Plots for Sale in Vijayanagar, Mysore", "seekerContact": "9123456780", "adminAlertSent": true, "requirementCode": "REQ-2026-5323", "matchedParameters": ["Service", "Category", "Subcategory", "Size"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=a639277f-309b-461e-88a5-3ba92c42b4a0", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=101be602-e1ac-4051-b885-1e67f48f3c96"}	\N	\N
818e2a19-1ffd-41fb-9b68-28f46d2e5ce6	2026-10-20 14:33:08.983	SYSTEM	Suresh Gowda	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-3012 <-> a639277f-309b-461e-88a5-3ba92c42b4a0	SUCCESS	{"service": "Buying", "propertyId": "a639277f-309b-461e-88a5-3ba92c42b4a0", "seekerName": "Ananya Reddy", "matchReason": "Service (Buying) • Category (Lands) • Subcategory (Plots) • Size (40x60)", "ownerContact": "9123456789", "propertyTitle": "Plots for Sale in Vijayanagar, Mysore", "seekerContact": "9123456780", "adminAlertSent": true, "requirementCode": "REQ-2026-3012", "matchedParameters": ["Service", "Category", "Subcategory", "Size"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=a639277f-309b-461e-88a5-3ba92c42b4a0", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=393ab493-817d-4aa5-bbfe-ceced156f17d"}	\N	\N
b8254832-7908-4b27-9a54-6d918b223f91	2026-10-20 14:33:09.015	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-TEST-4842 <-> 032d6f9b-4ee2-4f8c-bd20-d136ec6da79d	SUCCESS	{"service": "Buying", "propertyId": "032d6f9b-4ee2-4f8c-bd20-d136ec6da79d", "seekerName": "Rahul Sharma (Test Buyer)", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat) • Price Match", "ownerContact": "9876543210", "propertyTitle": "1 BHK Apartment Flat for Sale in Madni Colony, Hubli", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-TEST-4842", "matchedParameters": ["Service", "Category", "Subcategory", "Budget"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=032d6f9b-4ee2-4f8c-bd20-d136ec6da79d", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=39a815b7-e3a4-4066-8fd3-298883f55e7b"}	\N	\N
c143e684-4e59-413b-92ef-b9b53b466d11	2026-10-20 14:33:09.037	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1120 <-> 032d6f9b-4ee2-4f8c-bd20-d136ec6da79d	SUCCESS	{"service": "Buying", "propertyId": "032d6f9b-4ee2-4f8c-bd20-d136ec6da79d", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9876543210", "propertyTitle": "1 BHK Apartment Flat for Sale in Madni Colony, Hubli", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=032d6f9b-4ee2-4f8c-bd20-d136ec6da79d", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
7e22c55d-c1b2-4972-a507-b0e5cc3c70ab	2026-10-20 14:33:09.078	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-9613 <-> 032d6f9b-4ee2-4f8c-bd20-d136ec6da79d	SUCCESS	{"service": "Buying", "propertyId": "032d6f9b-4ee2-4f8c-bd20-d136ec6da79d", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Location (Madni Colony) • Category (House) • Subcategory (Apartment Flat) • 1 BHK", "ownerContact": "9876543210", "propertyTitle": "1 BHK Apartment Flat for Sale in Madni Colony, Hubli", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-9613", "matchedParameters": ["Service", "Location", "Category", "Subcategory", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=032d6f9b-4ee2-4f8c-bd20-d136ec6da79d", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=b0bd9bc7-df6f-4e33-b234-ff3d6661302a"}	\N	\N
64ab115f-9ab5-4925-95c5-e411303a0db5	2026-10-20 14:33:09.098	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 032d6f9b-4ee2-4f8c-bd20-d136ec6da79d	SUCCESS	{"service": "Buying", "propertyId": "032d6f9b-4ee2-4f8c-bd20-d136ec6da79d", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • City (Hubli) • Location (Madni Colony) • Category (House) • Subcategory (Apartment Flat)", "ownerContact": "9876543210", "propertyTitle": "1 BHK Apartment Flat for Sale in Madni Colony, Hubli", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "City", "Location", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=032d6f9b-4ee2-4f8c-bd20-d136ec6da79d", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
23499889-7e41-44df-96a9-03ac9ca747dd	2026-10-20 14:34:31.764	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	RENTING_PROPERTY_AD_SUBMISSION	\N	Renting	e8635d00-20ba-402e-9b4c-d7f7d59b99b0	SUCCESS	{"city": "hubli", "isGuest": false, "service": "Renting", "category": "House", "location": "madani colony", "priceOrRent": 22, "subcategory": "Apartment Flat", "fixedDeposit": 22, "contactNumber": "9876543210", "transactionType": "RENT"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
a0b1ba9a-d83e-4300-9408-163c9eb2035d	2026-10-20 16:29:27.998	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	PG___SHARING_REQUIREMENT_MET_ALERT	\N	PG / Sharing Matcher	REQ-2026-3338 <-> 3d706643-c306-4137-8f3a-75821742e1e4	SUCCESS	{"service": "PG / Sharing", "propertyId": "3d706643-c306-4137-8f3a-75821742e1e4", "seekerName": "Ramesh Student", "matchReason": "Service (Rental Ad for PG/Sharing) • Category (House) • Subcategory (Apartment Flat) • Furnishing (FULLY_FURNISHED) • Tenant (Single)", "ownerContact": "9823456789", "propertyTitle": "Cozy 1 BHK Flat near Koramangala", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-3338", "matchedParameters": ["Service", "Rental Ad", "Category", "Subcategory", "Furnishing", "Tenant Type"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=3d706643-c306-4137-8f3a-75821742e1e4", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8d74af96-fadb-439a-ad77-f87f4c7785ca"}	\N	\N
94674abd-41e1-40fd-a767-69224e3de6d7	2026-10-20 16:29:28.017	c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	Amit Sharma	SELLER	PG___SHARING_REQUIREMENT_MET_ALERT	\N	PG / Sharing Matcher	REQ-2026-3338 <-> d3cda819-376c-44b2-9d5b-020469dca00b	SUCCESS	{"service": "PG / Sharing", "propertyId": "d3cda819-376c-44b2-9d5b-020469dca00b", "seekerName": "Ramesh Student", "matchReason": "Service (Rental Ad for PG/Sharing) • Furnishing (FULLY_FURNISHED) • Tenant (Single)", "ownerContact": "9812345670", "propertyTitle": "Co-Living PG Room in HSR Layout", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-3338", "matchedParameters": ["Service", "Rental Ad", "Furnishing", "Tenant Type"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=d3cda819-376c-44b2-9d5b-020469dca00b", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8d74af96-fadb-439a-ad77-f87f4c7785ca"}	\N	\N
1f116d65-32fa-4209-a878-3feab7a2e3de	2026-10-20 16:29:28.023	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	PG___SHARING_REQUIREMENT_MET_ALERT	\N	PG / Sharing Matcher	REQ-2026-3338 <-> 35400c09-bb22-4a91-9d8c-d8ab2b1de6ee	SUCCESS	{"service": "PG / Sharing", "propertyId": "35400c09-bb22-4a91-9d8c-d8ab2b1de6ee", "seekerName": "Ramesh Student", "matchReason": "Service (Rental Ad for PG/Sharing) • Category (House) • Subcategory (Apartment Flat) • 2 BHK • Tenant (Single)", "ownerContact": "9823456789", "propertyTitle": "2 BHK APARTMENT in BTM Layout", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-3338", "matchedParameters": ["Service", "Rental Ad", "Category", "Subcategory", "BHK", "Tenant Type"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=35400c09-bb22-4a91-9d8c-d8ab2b1de6ee", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8d74af96-fadb-439a-ad77-f87f4c7785ca"}	\N	\N
a0ad359b-d19a-46bd-9ea0-7379842e7c32	2026-10-20 16:29:28.027	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	PG___SHARING_REQUIREMENT_MET_ALERT	\N	PG / Sharing Matcher	REQ-2026-3338 <-> 8905f724-5a30-46f2-a619-ec191f18808e	SUCCESS	{"service": "PG / Sharing", "propertyId": "8905f724-5a30-46f2-a619-ec191f18808e", "seekerName": "Ramesh Student", "matchReason": "Service (Rental Ad for PG/Sharing) • Category (House) • Subcategory (Apartment Flat) • Tenant (Single)", "ownerContact": "9823456789", "propertyTitle": "3 BHK APARTMENT in Delhi South", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-3338", "matchedParameters": ["Service", "Rental Ad", "Category", "Subcategory", "Tenant Type"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=8905f724-5a30-46f2-a619-ec191f18808e", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8d74af96-fadb-439a-ad77-f87f4c7785ca"}	\N	\N
ae2a72d2-5a0c-416d-84c1-47080c4dba46	2026-10-20 16:29:28.035	c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	Amit Sharma	SELLER	PG___SHARING_REQUIREMENT_MET_ALERT	\N	PG / Sharing Matcher	REQ-2026-3338 <-> f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	SUCCESS	{"service": "PG / Sharing", "propertyId": "f9c47bcc-c4c5-4d4a-a02d-db69a1f10914", "seekerName": "Ramesh Student", "matchReason": "Service (Rental Ad for PG/Sharing) • Category (House) • Subcategory (Apartment Flat) • 2 BHK • Tenant (Single)", "ownerContact": "9812345670", "propertyTitle": "Elegant 2 BHK Apartment in Whitefield", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-3338", "matchedParameters": ["Service", "Rental Ad", "Category", "Subcategory", "BHK", "Tenant Type"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=f9c47bcc-c4c5-4d4a-a02d-db69a1f10914", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8d74af96-fadb-439a-ad77-f87f4c7785ca"}	\N	\N
7e4bbde5-3008-4831-901e-ed85031c2b02	2026-10-20 16:29:28.041	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	SELLER	PG___SHARING_REQUIREMENT_MET_ALERT	\N	PG / Sharing Matcher	REQ-2026-3338 <-> e8635d00-20ba-402e-9b4c-d7f7d59b99b0	SUCCESS	{"service": "PG / Sharing", "propertyId": "e8635d00-20ba-402e-9b4c-d7f7d59b99b0", "seekerName": "Ramesh Student", "matchReason": "Service (Rental Ad for PG/Sharing) • Category (House) • Subcategory (Apartment Flat) • Budget Match • Tenant (Single)", "ownerContact": "9876543210", "propertyTitle": "Apartment Flat available for Rent in madani colony, hubli", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-3338", "matchedParameters": ["Service", "Rental Ad", "Category", "Subcategory", "Rental Budget", "Tenant Type"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e8635d00-20ba-402e-9b4c-d7f7d59b99b0", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8d74af96-fadb-439a-ad77-f87f4c7785ca"}	\N	\N
1b5f1aba-234f-4ee8-9db3-83a0ae4c287f	2026-10-20 16:29:28.05	admin-system	Property Submitter	SELLER	PG___SHARING_REQUIREMENT_MET_ALERT	\N	PG / Sharing Matcher	REQ-2026-3338 <-> ed21435c-25c6-4250-b154-76fcbe87f8b2	SUCCESS	{"service": "PG / Sharing", "propertyId": "ed21435c-25c6-4250-b154-76fcbe87f8b2", "seekerName": "Ramesh Student", "matchReason": "Service (Rental Ad for PG/Sharing) • City (Dharwad) • Location (Rajatgiri) • Category (House) • Subcategory (Apartment Flat) • 2 BHK • Budget Match • Tenant (Single)", "ownerContact": "9876500001", "propertyTitle": "2 BHK Rental Flat for Rent in Rajatgiri, Dharwad", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-3338", "matchedParameters": ["Service", "Rental Ad", "City", "Location", "Category", "Subcategory", "BHK", "Rental Budget", "Tenant Type"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=ed21435c-25c6-4250-b154-76fcbe87f8b2", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8d74af96-fadb-439a-ad77-f87f4c7785ca"}	\N	\N
07dbd49e-aa91-4d96-8fd0-b739d0408e76	2026-10-28 05:55:19.504	GUEST_SUBMITTER	Rizwanemohammad Husen	GUEST	PROPERTY_REQUIREMENT_SUBMITTED	\N	Leasing	REQ-2026-7434	SUCCESS	{"city": "hubli", "code": "REQ-2026-7434", "isGuest": true, "category": "House", "location": "Madani Colony, Gokul Road", "subcategory": "Apartment Flat"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36
3daa44a3-8ffd-4cab-9acc-6fc68f9fe51a	2026-10-28 06:36:46.535	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: PG / Sharing	cs-pg-sharing	SUCCESS	{"pageKey": "pg-sharing", "remarks": "Test Suite Reset", "pageName": "PG / Sharing", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.534Z", "previousStatus": "OFF"}	\N	\N
181d360e-a188-47d7-aef5-440c9043c270	2026-10-28 05:55:19.87	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-2026-7434 <-> 250f3a0d-3ca9-416c-bd27-88a6969a2094	SUCCESS	{"service": "Leasing", "propertyId": "250f3a0d-3ca9-416c-bd27-88a6969a2094", "seekerName": "Rizwanemohammad Husen", "matchReason": "Service (Leasing) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK VILLA in Mumbai South", "seekerContact": "09900167168", "adminAlertSent": true, "requirementCode": "REQ-2026-7434", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=250f3a0d-3ca9-416c-bd27-88a6969a2094", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c542ed5c-16b7-4180-814f-9db5fc2cb879"}	\N	\N
8192f55d-adff-4e8f-8ee2-8f44c2441ae9	2026-10-28 05:55:19.977	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-2026-7434 <-> 2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f	SUCCESS	{"service": "Leasing", "propertyId": "2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f", "seekerName": "Rizwanemohammad Husen", "matchReason": "Service (Leasing) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK VILLA in Delhi South", "seekerContact": "09900167168", "adminAlertSent": true, "requirementCode": "REQ-2026-7434", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c542ed5c-16b7-4180-814f-9db5fc2cb879"}	\N	\N
4fce30e1-526a-44ae-924b-62c9f02f1e14	2026-10-28 05:55:20.098	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-2026-7434 <-> a1e80a20-cbbb-4372-8f8f-e49dea3ab032	SUCCESS	{"service": "Leasing", "propertyId": "a1e80a20-cbbb-4372-8f8f-e49dea3ab032", "seekerName": "Rizwanemohammad Husen", "matchReason": "Service (Leasing) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK VILLA in Hyderabad South", "seekerContact": "09900167168", "adminAlertSent": true, "requirementCode": "REQ-2026-7434", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=a1e80a20-cbbb-4372-8f8f-e49dea3ab032", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c542ed5c-16b7-4180-814f-9db5fc2cb879"}	\N	\N
e2c67eda-fbed-433b-ba65-f6a0f49b4304	2026-10-28 05:55:20.264	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-2026-7434 <-> c851eed2-8b95-477f-8cdc-0894cd6697c9	SUCCESS	{"service": "Leasing", "propertyId": "c851eed2-8b95-477f-8cdc-0894cd6697c9", "seekerName": "Rizwanemohammad Husen", "matchReason": "Service (Leasing) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK VILLA in Chennai South", "seekerContact": "09900167168", "adminAlertSent": true, "requirementCode": "REQ-2026-7434", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=c851eed2-8b95-477f-8cdc-0894cd6697c9", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c542ed5c-16b7-4180-814f-9db5fc2cb879"}	\N	\N
c62e3035-1616-4e7e-aba5-c55a99e5af8f	2026-10-28 05:55:20.401	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-2026-7434 <-> 4f37c471-67f8-4638-a2c5-4698b4537e67	SUCCESS	{"service": "Leasing", "propertyId": "4f37c471-67f8-4638-a2c5-4698b4537e67", "seekerName": "Rizwanemohammad Husen", "matchReason": "Service (Leasing) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK VILLA in Pune South", "seekerContact": "09900167168", "adminAlertSent": true, "requirementCode": "REQ-2026-7434", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=4f37c471-67f8-4638-a2c5-4698b4537e67", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c542ed5c-16b7-4180-814f-9db5fc2cb879"}	\N	\N
7eeadf23-50ac-4bfd-a384-2ff54de7b5d0	2026-10-28 05:55:20.549	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-2026-7434 <-> 28c2a934-59ec-4b4b-b5ac-267347915858	SUCCESS	{"service": "Leasing", "propertyId": "28c2a934-59ec-4b4b-b5ac-267347915858", "seekerName": "Rizwanemohammad Husen", "matchReason": "Service (Leasing) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK VILLA in Kolkata South", "seekerContact": "09900167168", "adminAlertSent": true, "requirementCode": "REQ-2026-7434", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=28c2a934-59ec-4b4b-b5ac-267347915858", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c542ed5c-16b7-4180-814f-9db5fc2cb879"}	\N	\N
54397182-3f0a-46a3-83e8-af1256b2380b	2026-10-28 05:55:20.642	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-2026-7434 <-> 410b9433-2b8f-48b8-b25b-6261b6430ef5	SUCCESS	{"service": "Leasing", "propertyId": "410b9433-2b8f-48b8-b25b-6261b6430ef5", "seekerName": "Rizwanemohammad Husen", "matchReason": "Service (Leasing) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK VILLA in Ahmedabad South", "seekerContact": "09900167168", "adminAlertSent": true, "requirementCode": "REQ-2026-7434", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=410b9433-2b8f-48b8-b25b-6261b6430ef5", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c542ed5c-16b7-4180-814f-9db5fc2cb879"}	\N	\N
001d0d9d-3789-4afd-8fd1-adbeca606775	2026-10-28 05:55:20.803	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-2026-7434 <-> 7984b8d8-66f9-419c-9e6c-d8f47cc3866a	SUCCESS	{"service": "Leasing", "propertyId": "7984b8d8-66f9-419c-9e6c-d8f47cc3866a", "seekerName": "Rizwanemohammad Husen", "matchReason": "Service (Leasing) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK VILLA in Gurugram South", "seekerContact": "09900167168", "adminAlertSent": true, "requirementCode": "REQ-2026-7434", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=7984b8d8-66f9-419c-9e6c-d8f47cc3866a", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c542ed5c-16b7-4180-814f-9db5fc2cb879"}	\N	\N
43accbb0-f127-447e-9323-f3f4069cf6d6	2026-10-28 05:55:21.074	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-2026-7434 <-> 794b4a96-9b68-4b28-8158-d4370637c5ba	SUCCESS	{"service": "Leasing", "propertyId": "794b4a96-9b68-4b28-8158-d4370637c5ba", "seekerName": "Rizwanemohammad Husen", "matchReason": "Service (Leasing) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK VILLA in Noida South", "seekerContact": "09900167168", "adminAlertSent": true, "requirementCode": "REQ-2026-7434", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=794b4a96-9b68-4b28-8158-d4370637c5ba", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c542ed5c-16b7-4180-814f-9db5fc2cb879"}	\N	\N
a08882c6-b30f-4d94-a1e8-78d9ce0bc2b4	2026-10-28 06:36:46.563	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Inspection	cs-inspection	SUCCESS	{"pageKey": "inspection", "remarks": "Test Suite Reset", "pageName": "Inspection", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.561Z", "previousStatus": "OFF"}	\N	\N
84740629-3adc-42b0-b262-14d71b51bb7b	2026-10-28 06:36:46.576	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Document Drafting	cs-document-drafting	SUCCESS	{"pageKey": "document-drafting", "remarks": "Test Suite Reset", "pageName": "Document Drafting", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.575Z", "previousStatus": "OFF"}	\N	\N
64c22fc1-07c1-4963-a312-2737cd5723b7	2026-10-28 06:36:46.589	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Documentation	cs-documentation	SUCCESS	{"pageKey": "documentation", "remarks": "Test Suite Reset", "pageName": "Documentation", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.588Z", "previousStatus": "OFF"}	\N	\N
933a59d3-0fde-4d7c-a7f4-848cf686f6ad	2026-10-28 06:36:46.602	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Legal Reference	cs-legal-reference	SUCCESS	{"pageKey": "legal-reference", "remarks": "Test Suite Reset", "pageName": "Legal Reference", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.601Z", "previousStatus": "OFF"}	\N	\N
6efe2d20-215b-498f-b358-e1359c4c5ce0	2026-10-28 06:36:46.618	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Contact	cs-contact	SUCCESS	{"pageKey": "contact", "remarks": "Test Suite Reset", "pageName": "Contact", "pageType": "Static Page", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.616Z", "previousStatus": "OFF"}	\N	\N
a948687a-24c1-443f-9870-c25a5210ee68	2026-10-28 06:36:46.639	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: About Us	cs-about-us	SUCCESS	{"pageKey": "about-us", "remarks": "Test Suite Reset", "pageName": "About Us", "pageType": "Static Page", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.638Z", "previousStatus": "OFF"}	\N	\N
411fc09e-5569-4b5a-b915-ef7ab1faecab	2026-10-28 06:36:46.653	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Properties Marketplace	cs-properties	SUCCESS	{"pageKey": "properties", "remarks": "Test Suite Reset", "pageName": "Properties Marketplace", "pageType": "Public Section", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.651Z", "previousStatus": "OFF"}	\N	\N
4dcaacae-8d42-4494-9ac3-d11d5fbb556d	2026-10-28 06:36:46.667	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Buying	cs-buying	SUCCESS	{"pageKey": "buying", "remarks": "Maintenance and listing audit in progress", "pageName": "Buying", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-10-28T06:36:46.666Z", "previousStatus": "OFF"}	\N	\N
5095806a-997e-4119-a4e5-c26f9e7af2b3	2026-10-28 06:36:46.688	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Buying	cs-buying	SUCCESS	{"pageKey": "buying", "remarks": "Buying restored", "pageName": "Buying", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.687Z", "previousStatus": "ON"}	\N	\N
e3106890-724c-4542-a557-4e9879b0fd73	2026-10-28 06:36:46.702	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Buying	cs-buying	SUCCESS	{"pageKey": "buying", "remarks": "Buying restored", "pageName": "Buying", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.701Z", "previousStatus": "OFF"}	\N	\N
3df1c950-8b18-43b3-b87a-0f834c3fea16	2026-10-28 06:36:46.715	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Selling	cs-selling	SUCCESS	{"pageKey": "selling", "remarks": "Test Suite Reset", "pageName": "Selling", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-10-28T06:36:46.714Z", "previousStatus": "OFF"}	\N	\N
82d1b03b-35f5-4dba-9aff-23b9f6243dd7	2026-10-28 06:36:46.729	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Home Page	cs-home	SUCCESS	{"pageKey": "home", "remarks": "Platform global preparation", "pageName": "Home Page", "pageType": "Home Page", "newStatus": "ON", "timestamp": "2026-10-28T06:36:46.728Z", "previousStatus": "OFF"}	\N	\N
2a62fdbe-9f37-4776-8c62-e1ade632edb8	2026-10-28 06:36:46.742	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Contact	cs-contact	SUCCESS	{"pageKey": "contact", "remarks": "Test Suite Reset", "pageName": "Contact", "pageType": "Static Page", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.741Z", "previousStatus": "OFF"}	\N	\N
6571039f-c507-4c65-8abe-6b776217786d	2026-10-28 06:36:46.756	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Contact	cs-contact	SUCCESS	{"pageKey": "contact", "remarks": "Test Suite Reset", "pageName": "Contact", "pageType": "Static Page", "newStatus": "ON", "timestamp": "2026-10-28T06:36:46.755Z", "previousStatus": "OFF"}	\N	\N
f26e264f-4617-45d5-9234-d086aaab180e	2026-10-28 06:36:46.77	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: About Us	cs-about-us	SUCCESS	{"pageKey": "about-us", "remarks": "Test Suite Reset", "pageName": "About Us", "pageType": "Static Page", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.768Z", "previousStatus": "OFF"}	\N	\N
e5ce33d1-8ee3-46cd-a7bc-3d9818f8ce97	2026-10-28 06:36:46.784	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: About Us	cs-about-us	SUCCESS	{"pageKey": "about-us", "remarks": "Test Suite Reset", "pageName": "About Us", "pageType": "Static Page", "newStatus": "ON", "timestamp": "2026-10-28T06:36:46.783Z", "previousStatus": "OFF"}	\N	\N
39522158-9aa6-4a9c-bab8-65fb803a67c6	2026-10-28 06:36:46.798	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Contact	cs-contact	SUCCESS	{"pageKey": "contact", "remarks": "Test Suite Reset", "pageName": "Contact", "pageType": "Static Page", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.797Z", "previousStatus": "ON"}	\N	\N
3c77e4b2-9754-4119-9737-98a123d8f4e9	2026-10-28 06:36:46.814	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: About Us	cs-about-us	SUCCESS	{"pageKey": "about-us", "remarks": "Test Suite Reset", "pageName": "About Us", "pageType": "Static Page", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.812Z", "previousStatus": "ON"}	\N	\N
d6008cbd-6cf3-4ebe-a2ed-a37c37df189b	2026-10-28 06:36:46.829	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Home Page	cs-home	SUCCESS	{"pageKey": "home", "remarks": "Platform live again", "pageName": "Home Page", "pageType": "Home Page", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.828Z", "previousStatus": "ON"}	\N	\N
b01a79c8-f1c8-4948-b0df-57331019612d	2026-10-28 06:36:46.864	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Home Page	cs-home	SUCCESS	{"pageKey": "home", "remarks": "Default live state", "pageName": "Home Page", "pageType": "Home Page", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.862Z", "previousStatus": "OFF"}	\N	\N
d92aaee0-23b7-404e-ab0c-98195b575b4a	2026-10-28 06:36:46.882	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Buying	cs-buying	SUCCESS	{"pageKey": "buying", "remarks": "Default live state", "pageName": "Buying", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.881Z", "previousStatus": "OFF"}	\N	\N
988b2119-25b6-490a-87a0-0a3c8306e7a5	2026-10-28 06:36:46.897	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Selling	cs-selling	SUCCESS	{"pageKey": "selling", "remarks": "Default live state", "pageName": "Selling", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.896Z", "previousStatus": "ON"}	\N	\N
98e993e0-193a-48d4-9bb7-86f0eb04a7f8	2026-10-28 06:36:46.916	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Renting	cs-renting	SUCCESS	{"pageKey": "renting", "remarks": "Default live state", "pageName": "Renting", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.915Z", "previousStatus": "OFF"}	\N	\N
09bd2d1e-b1cf-47be-adf7-bc3f64745ebb	2026-10-28 06:36:46.934	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Leasing	cs-leasing	SUCCESS	{"pageKey": "leasing", "remarks": "Default live state", "pageName": "Leasing", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.933Z", "previousStatus": "OFF"}	\N	\N
f2eae1f3-11b7-4cfa-95cc-3e2991dbc32d	2026-10-28 06:36:46.948	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: PG / Sharing	cs-pg-sharing	SUCCESS	{"pageKey": "pg-sharing", "remarks": "Default live state", "pageName": "PG / Sharing", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.947Z", "previousStatus": "OFF"}	\N	\N
a95c01be-62e9-47c6-92cb-e9a41497174b	2026-10-28 06:36:46.963	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Maintenance	cs-maintenance	SUCCESS	{"pageKey": "maintenance", "remarks": "Default live state", "pageName": "Maintenance", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.962Z", "previousStatus": "OFF"}	\N	\N
2a2618ca-9ce1-40c0-91dc-c74403e5f62e	2026-10-28 06:36:46.977	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Inspection	cs-inspection	SUCCESS	{"pageKey": "inspection", "remarks": "Default live state", "pageName": "Inspection", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.976Z", "previousStatus": "OFF"}	\N	\N
df6608ff-3e63-4fd3-b00f-477bf74f04e0	2026-10-28 06:36:46.992	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Document Drafting	cs-document-drafting	SUCCESS	{"pageKey": "document-drafting", "remarks": "Default live state", "pageName": "Document Drafting", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:46.991Z", "previousStatus": "OFF"}	\N	\N
911ca62f-d3bd-46ff-8e54-168842ea38d0	2026-10-28 06:36:47.006	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Documentation	cs-documentation	SUCCESS	{"pageKey": "documentation", "remarks": "Default live state", "pageName": "Documentation", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:47.005Z", "previousStatus": "OFF"}	\N	\N
6ec3f2f3-9ea8-4f76-bca1-6d1a1a94246a	2026-10-28 06:36:47.022	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Legal Reference	cs-legal-reference	SUCCESS	{"pageKey": "legal-reference", "remarks": "Default live state", "pageName": "Legal Reference", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:47.020Z", "previousStatus": "OFF"}	\N	\N
75b323db-7c4f-4a33-a3ac-d4b6fb04c64f	2026-10-28 06:36:47.037	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Contact	cs-contact	SUCCESS	{"pageKey": "contact", "remarks": "Default live state", "pageName": "Contact", "pageType": "Static Page", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:47.036Z", "previousStatus": "OFF"}	\N	\N
b3c45517-9382-48c4-b5fb-098b6a865c8e	2026-10-28 06:36:47.053	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: About Us	cs-about-us	SUCCESS	{"pageKey": "about-us", "remarks": "Default live state", "pageName": "About Us", "pageType": "Static Page", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:47.052Z", "previousStatus": "OFF"}	\N	\N
d27da939-6009-4a43-a886-6b3856a893f9	2026-10-28 06:36:47.068	admin-test-01	Master Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Properties Marketplace	cs-properties	SUCCESS	{"pageKey": "properties", "remarks": "Default live state", "pageName": "Properties Marketplace", "pageType": "Public Section", "newStatus": "OFF", "timestamp": "2026-10-28T06:36:47.067Z", "previousStatus": "OFF"}	\N	\N
41d3e7e7-106f-4ce0-b4c0-5c1679ba1b6b	2026-10-28 06:39:32.724	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	SERVICE_DEACTIVATED	1d38613b-88cf-496d-9ee6-99039ebd56fa	Buying	\N	SUCCESS	{"isActive": false}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
f88700cb-bda4-4bde-827b-28e8c152014a	2026-10-28 06:39:40.708	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	SERVICE_ACTIVATED	1d38613b-88cf-496d-9ee6-99039ebd56fa	Buying	\N	SUCCESS	{"isActive": true}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
cab41b55-2717-4b4d-9c96-67a2dfeb0740	2026-10-28 07:15:16.254	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Maintenance	cs-maintenance	SUCCESS	{"pageKey": "maintenance", "remarks": "Default live state", "pageName": "Maintenance", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-10-28T07:15:16.247Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
6443532f-6a67-49b2-a858-d51733b64fd4	2026-10-28 07:16:09.787	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Home Page	cs-home	SUCCESS	{"pageKey": "home", "remarks": "Default live state", "pageName": "Home Page", "pageType": "Home Page", "newStatus": "ON", "timestamp": "2026-10-28T07:16:09.747Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
1c6705aa-2377-499b-84f1-a4c5e7e1d80a	2026-10-28 07:16:39.645	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Contact	cs-contact	SUCCESS	{"pageKey": "contact", "remarks": "Default live state", "pageName": "Contact", "pageType": "Static Page", "newStatus": "ON", "timestamp": "2026-10-28T07:16:39.638Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
5b4a455f-5c33-45b8-a3a9-c421b1d55aab	2026-10-28 07:16:40.841	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Contact	cs-contact	SUCCESS	{"pageKey": "contact", "remarks": "Default live state", "pageName": "Contact", "pageType": "Static Page", "newStatus": "OFF", "timestamp": "2026-10-28T07:16:40.838Z", "previousStatus": "ON"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
df1aeccc-5ea5-4729-add0-74dfb038bfbf	2026-10-28 07:16:43.858	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: About Us	cs-about-us	SUCCESS	{"pageKey": "about-us", "remarks": "Default live state", "pageName": "About Us", "pageType": "Static Page", "newStatus": "ON", "timestamp": "2026-10-28T07:16:43.854Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
a43f8335-94a2-4fdb-b8bf-80737fd3e3d8	2026-10-28 07:16:46.646	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: About Us	cs-about-us	SUCCESS	{"pageKey": "about-us", "remarks": "Default live state", "pageName": "About Us", "pageType": "Static Page", "newStatus": "OFF", "timestamp": "2026-10-28T07:16:46.641Z", "previousStatus": "ON"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
677d51a4-cb31-4ddd-b730-cc6c3f80640b	2026-10-28 07:49:19.577	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Home Page	cs-home	SUCCESS	{"pageKey": "home", "remarks": "Default live state", "pageName": "Home Page", "pageType": "Home Page", "newStatus": "OFF", "timestamp": "2026-10-28T07:49:19.570Z", "previousStatus": "ON"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
4f5abd02-2277-488a-aebd-5351d86c7f4d	2026-10-28 10:48:38.558	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Home Page	cs-home	SUCCESS	{"pageKey": "home", "remarks": "Default live state", "pageName": "Home Page", "pageType": "Home Page", "newStatus": "ON", "timestamp": "2026-10-28T10:48:38.538Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
fa1bd4bc-89ef-4973-ae4d-d458bcb30ae6	2026-10-28 10:49:07.39	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Home Page	cs-home	SUCCESS	{"pageKey": "home", "remarks": "Default live state", "pageName": "Home Page", "pageType": "Home Page", "newStatus": "OFF", "timestamp": "2026-10-28T10:49:07.387Z", "previousStatus": "ON"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
d76d39b4-d498-4de9-aa98-b8f895b43304	2026-10-28 10:55:19.731	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Inspection	cs-inspection	SUCCESS	{"pageKey": "inspection", "remarks": "Default live state", "pageName": "Inspection", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-10-28T10:55:19.722Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
33f1361a-7b39-4d47-b266-b02f263e8dd6	2026-10-28 10:55:21.36	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Document Drafting	cs-document-drafting	SUCCESS	{"pageKey": "document-drafting", "remarks": "Default live state", "pageName": "Document Drafting", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-10-28T10:55:21.354Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
e05f96b4-4269-495b-b05f-b8cc43584ab7	2026-10-28 10:55:22.654	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Documentation	cs-documentation	SUCCESS	{"pageKey": "documentation", "remarks": "Default live state", "pageName": "Documentation", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-10-28T10:55:22.650Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
6a330ae3-3daf-4663-82f4-b29129401249	2026-10-28 10:55:27.032	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Legal Reference	cs-legal-reference	SUCCESS	{"pageKey": "legal-reference", "remarks": "Default live state", "pageName": "Legal Reference", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-10-28T10:55:27.028Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
358c263a-482b-47ba-847b-9e8850a2e567	2026-10-28 17:44:14.103	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Home Page	cs-home	SUCCESS	{"pageKey": "home", "remarks": "Default live state", "pageName": "Home Page", "pageType": "Home Page", "newStatus": "ON", "timestamp": "2026-10-28T17:44:14.095Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
fdf39611-2109-4c89-a31a-abada00cc4fb	2026-10-28 17:44:16.118	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Home Page	cs-home	SUCCESS	{"pageKey": "home", "remarks": "Default live state", "pageName": "Home Page", "pageType": "Home Page", "newStatus": "OFF", "timestamp": "2026-10-28T17:44:16.109Z", "previousStatus": "ON"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
fd6d1039-bf8f-40cc-b078-a307a05a6e98	2026-10-28 17:44:22.163	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Maintenance	cs-maintenance	SUCCESS	{"pageKey": "maintenance", "remarks": "Default live state", "pageName": "Maintenance", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T17:44:22.156Z", "previousStatus": "ON"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
102397e2-0d31-4eb2-b7b1-a5fc5170ed6e	2026-10-28 17:44:23.582	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Inspection	cs-inspection	SUCCESS	{"pageKey": "inspection", "remarks": "Default live state", "pageName": "Inspection", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T17:44:23.575Z", "previousStatus": "ON"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
08114e1f-1eee-425c-abd5-baeb9b23a561	2026-10-28 17:44:53.52	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Document Drafting	cs-document-drafting	SUCCESS	{"pageKey": "document-drafting", "remarks": "Default live state", "pageName": "Document Drafting", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T17:44:53.511Z", "previousStatus": "ON"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
d702d4df-4ba7-4ea6-a0f5-3f58b0f27b69	2026-10-28 17:44:55.26	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Documentation	cs-documentation	SUCCESS	{"pageKey": "documentation", "remarks": "Default live state", "pageName": "Documentation", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T17:44:55.253Z", "previousStatus": "ON"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
c2effbb8-9c0e-446d-b3b9-ca90bd64588a	2026-10-28 17:44:57.033	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Legal Reference	cs-legal-reference	SUCCESS	{"pageKey": "legal-reference", "remarks": "Default live state", "pageName": "Legal Reference", "pageType": "RE-Service", "newStatus": "OFF", "timestamp": "2026-10-28T17:44:57.025Z", "previousStatus": "ON"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0
0255cc27-1e3f-4d73-aa07-9d11340ee1a1	2026-10-31 08:53:18.872	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	UPDATE_SITE_SETTINGS_ABOUT	\N	\N	\N	SUCCESS	{"summary": "Updated About Us public page content via Site Settings CMS"}	\N	\N
7b0cc306-d738-4c43-97b5-d9422e0ee3d4	2026-10-31 08:53:19.01	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	UPDATE_SITE_SETTINGS_ABOUT	\N	\N	\N	SUCCESS	{"summary": "Updated About Us public page content via Site Settings CMS"}	\N	\N
736a095a-762b-4a2f-a41d-8e0e7b15c6c2	2026-10-31 08:53:19.221	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	UPDATE_SITE_SETTINGS_CONTACT	\N	\N	\N	SUCCESS	{"summary": "Updated Contact Us public page content via Site Settings CMS"}	\N	\N
16714807-7548-4f16-986b-4cc3e787a445	2026-10-31 08:53:19.321	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	UPDATE_SITE_SETTINGS_CONTACT	\N	\N	\N	SUCCESS	{"summary": "Updated Contact Us public page content via Site Settings CMS"}	\N	\N
c7a0bab6-92ee-40dc-92ac-43ad5516de67	2026-10-31 08:53:19.496	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	UPDATE_SITE_SETTINGS_INQUIRE	\N	\N	\N	SUCCESS	{"summary": "Updated Inquire public page content via Site Settings CMS"}	\N	\N
c6588809-dd62-4bc5-9af6-6d69c559251e	2026-10-31 08:53:19.73	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	UPDATE_SITE_SETTINGS_INQUIRE	\N	\N	\N	SUCCESS	{"summary": "Updated Inquire public page content via Site Settings CMS"}	\N	\N
67c6d5e9-d3ce-460a-940f-a7132518e136	2026-10-31 08:53:51.842	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar	ADMIN	UPDATE_SITE_SETTINGS_ABOUT	\N	\N	\N	SUCCESS	{"summary": "Updated About Us public page content via Site Settings CMS"}	\N	\N
941286c1-9b7c-401f-bd6f-eebbba46b01a	2026-11-01 11:56:44.333	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Maintenance	cs-maintenance	SUCCESS	{"pageKey": "maintenance", "remarks": "Default live state", "pageName": "Maintenance", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-11-01T11:56:44.328Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36 Edg/156.0.0.0
daf49a05-6f5e-49b5-a35f-83a58bb7a198	2026-11-01 11:56:45.488	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Inspection	cs-inspection	SUCCESS	{"pageKey": "inspection", "remarks": "Default live state", "pageName": "Inspection", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-11-01T11:56:45.485Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36 Edg/156.0.0.0
a1735b88-e018-4911-8a49-da14c70e998e	2026-11-01 11:56:46.903	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Document Drafting	cs-document-drafting	SUCCESS	{"pageKey": "document-drafting", "remarks": "Default live state", "pageName": "Document Drafting", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-11-01T11:56:46.901Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36 Edg/156.0.0.0
1f06bad7-8f23-4209-927e-9c7aedf4fb3d	2026-11-01 11:56:48.127	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Documentation	cs-documentation	SUCCESS	{"pageKey": "documentation", "remarks": "Default live state", "pageName": "Documentation", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-11-01T11:56:48.123Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36 Edg/156.0.0.0
1b29a570-da49-4106-9bed-a6e321beac9c	2026-11-01 11:56:49.702	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin	ADMIN	COMING_SOON_TOGGLE	\N	Coming Soon: Legal Reference	cs-legal-reference	SUCCESS	{"pageKey": "legal-reference", "remarks": "Default live state", "pageName": "Legal Reference", "pageType": "RE-Service", "newStatus": "ON", "timestamp": "2026-11-01T11:56:49.700Z", "previousStatus": "OFF"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36 Edg/156.0.0.0
1ab8eaeb-c706-4874-a3a2-7563ae4f5d21	2026-12-13 06:31:28.058	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin	ADMIN	SERVICE_HOME_VISIBILITY_CHANGED	1d38613b-88cf-496d-9ee6-99039ebd56fa	Buying	\N	SUCCESS	{"showOnHome": false}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36
5f2524d7-e833-4759-aa6f-118be1134e86	2026-12-13 06:31:30.23	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin	ADMIN	SERVICE_HOME_VISIBILITY_CHANGED	1d38613b-88cf-496d-9ee6-99039ebd56fa	Buying	\N	SUCCESS	{"showOnHome": true}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36
b3907b8a-b742-43cb-8403-cd22f328587b	2026-12-13 06:33:40.743	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-7898 <-> 0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	SUCCESS	{"service": "Buying", "propertyId": "0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Koramangala", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-7898", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=72f2237e-22e8-4f14-a31c-a50f5e3d5788"}	\N	\N
0554142c-6c6e-47e1-b2ed-e790599de782	2026-12-13 06:33:40.772	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-9255 <-> 0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	SUCCESS	{"service": "Buying", "propertyId": "0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Koramangala", "seekerContact": "9988771122", "adminAlertSent": true, "requirementCode": "REQ-2026-9255", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=87ceb9fc-fa58-4968-81af-786f4e7e96b2"}	\N	\N
41d01dec-bc06-4095-b110-74cfaffdc4b1	2026-12-13 06:33:40.803	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1120 <-> 0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	SUCCESS	{"service": "Buying", "propertyId": "0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Koramangala", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
2f0783e9-7f23-4820-a572-3cf40f4e4139	2026-12-13 06:33:40.837	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	SUCCESS	{"service": "Buying", "propertyId": "0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Koramangala", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
86579242-1268-4f98-a4f1-ccce066efbfb	2026-12-13 06:33:40.863	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> 0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	SUCCESS	{"service": "Buying", "propertyId": "0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Koramangala", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
b5e51e54-7679-485d-b938-abfe9c790a19	2026-12-13 06:33:40.895	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8169 <-> 0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	SUCCESS	{"service": "Buying", "propertyId": "0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Koramangala", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8169", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8204e2e2-e8a5-4db7-9da5-2d4330193ad9"}	\N	\N
f707cdd8-8079-460e-9b9f-9ae6b299d3c6	2026-12-13 06:33:40.951	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-2828 <-> 0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	SUCCESS	{"service": "Buying", "propertyId": "0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "seekerName": "Guest Seeker", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Koramangala", "seekerContact": "9988776655", "adminAlertSent": true, "requirementCode": "REQ-2026-2828", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=3ef821e1-8a97-4cf7-9dd3-f4027c64c3cb"}	\N	\N
85120040-3136-4889-9154-6a53cfd0e285	2026-12-13 06:33:40.989	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-5884 <-> 0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	SUCCESS	{"service": "Buying", "propertyId": "0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "seekerName": "Guest Seeker", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Koramangala", "seekerContact": "9988776655", "adminAlertSent": true, "requirementCode": "REQ-2026-5884", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=a06ea811-de0e-4f26-9a0b-24e6d4e6f193"}	\N	\N
27977ee4-6bf6-4bff-9f0f-2929514af6e2	2026-12-13 06:33:41.113	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-9255 <-> 2dee3cf6-e277-42a7-bd0a-26251085c2f8	SUCCESS	{"service": "Buying", "propertyId": "2dee3cf6-e277-42a7-bd0a-26251085c2f8", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "Luxurious 3 BHK Villa in Sarjapur Road", "seekerContact": "9988771122", "adminAlertSent": true, "requirementCode": "REQ-2026-9255", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2dee3cf6-e277-42a7-bd0a-26251085c2f8", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=87ceb9fc-fa58-4968-81af-786f4e7e96b2"}	\N	\N
f4da8fed-a5cc-4972-826c-45018256127b	2026-12-13 06:33:41.14	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-TEST-4842 <-> 2dee3cf6-e277-42a7-bd0a-26251085c2f8	SUCCESS	{"service": "Buying", "propertyId": "2dee3cf6-e277-42a7-bd0a-26251085c2f8", "seekerName": "Rahul Sharma (Test Buyer)", "matchReason": "Service (Buying) • Category (House) • 3 BHK", "ownerContact": "9823456789", "propertyTitle": "Luxurious 3 BHK Villa in Sarjapur Road", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-TEST-4842", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2dee3cf6-e277-42a7-bd0a-26251085c2f8", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=39a815b7-e3a4-4066-8fd3-298883f55e7b"}	\N	\N
8a206952-8d3a-43d8-a555-9a9c433fa2f1	2026-12-13 06:33:41.179	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-2828 <-> 2dee3cf6-e277-42a7-bd0a-26251085c2f8	SUCCESS	{"service": "Buying", "propertyId": "2dee3cf6-e277-42a7-bd0a-26251085c2f8", "seekerName": "Guest Seeker", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House) • Subcategory (Villa)", "ownerContact": "9823456789", "propertyTitle": "Luxurious 3 BHK Villa in Sarjapur Road", "seekerContact": "9988776655", "adminAlertSent": true, "requirementCode": "REQ-2026-2828", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2dee3cf6-e277-42a7-bd0a-26251085c2f8", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=3ef821e1-8a97-4cf7-9dd3-f4027c64c3cb"}	\N	\N
41cfd039-e56c-4da1-aaaf-cb4f64ed2fac	2026-12-13 06:33:41.206	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-5884 <-> 2dee3cf6-e277-42a7-bd0a-26251085c2f8	SUCCESS	{"service": "Buying", "propertyId": "2dee3cf6-e277-42a7-bd0a-26251085c2f8", "seekerName": "Guest Seeker", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House) • Subcategory (Villa)", "ownerContact": "9823456789", "propertyTitle": "Luxurious 3 BHK Villa in Sarjapur Road", "seekerContact": "9988776655", "adminAlertSent": true, "requirementCode": "REQ-2026-5884", "matchedParameters": ["Service", "City", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=2dee3cf6-e277-42a7-bd0a-26251085c2f8", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=a06ea811-de0e-4f26-9a0b-24e6d4e6f193"}	\N	\N
daf25cab-10e5-4c05-8c0a-d2d09d18ce07	2026-12-13 06:33:41.289	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-7898 <-> f69cb9bd-ee8f-4788-91cd-5c1d032da04f	SUCCESS	{"service": "Buying", "propertyId": "f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "3 BHK INDEPENDENT HOUSE in Marathahalli", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-7898", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=72f2237e-22e8-4f14-a31c-a50f5e3d5788"}	\N	\N
ea526261-609b-4e22-9401-54f607564ada	2026-12-13 06:33:41.316	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-9255 <-> f69cb9bd-ee8f-4788-91cd-5c1d032da04f	SUCCESS	{"service": "Buying", "propertyId": "f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "3 BHK INDEPENDENT HOUSE in Marathahalli", "seekerContact": "9988771122", "adminAlertSent": true, "requirementCode": "REQ-2026-9255", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=87ceb9fc-fa58-4968-81af-786f4e7e96b2"}	\N	\N
405b6a28-5d0f-4b8d-9edc-5b5bb622486b	2026-12-13 06:33:41.344	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-TEST-4842 <-> f69cb9bd-ee8f-4788-91cd-5c1d032da04f	SUCCESS	{"service": "Buying", "propertyId": "f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "seekerName": "Rahul Sharma (Test Buyer)", "matchReason": "Service (Buying) • Category (House) • 3 BHK", "ownerContact": "9823456789", "propertyTitle": "3 BHK INDEPENDENT HOUSE in Marathahalli", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-TEST-4842", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=39a815b7-e3a4-4066-8fd3-298883f55e7b"}	\N	\N
bf54059c-ff39-41e7-8cd1-90acd05fc3d3	2026-12-13 06:33:41.379	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> f69cb9bd-ee8f-4788-91cd-5c1d032da04f	SUCCESS	{"service": "Buying", "propertyId": "f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "3 BHK INDEPENDENT HOUSE in Marathahalli", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
0081851a-3043-47e0-8b67-e1413057d754	2026-12-13 06:33:41.409	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8169 <-> f69cb9bd-ee8f-4788-91cd-5c1d032da04f	SUCCESS	{"service": "Buying", "propertyId": "f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "seekerName": "Rahul Sharma", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "3 BHK INDEPENDENT HOUSE in Marathahalli", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8169", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=8204e2e2-e8a5-4db7-9da5-2d4330193ad9"}	\N	\N
2018bb2b-12e8-44d8-a3a3-1e40b7b25491	2026-12-13 06:33:41.442	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-2828 <-> f69cb9bd-ee8f-4788-91cd-5c1d032da04f	SUCCESS	{"service": "Buying", "propertyId": "f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "seekerName": "Guest Seeker", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "3 BHK INDEPENDENT HOUSE in Marathahalli", "seekerContact": "9988776655", "adminAlertSent": true, "requirementCode": "REQ-2026-2828", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=3ef821e1-8a97-4cf7-9dd3-f4027c64c3cb"}	\N	\N
47ae4371-5408-4ce5-b634-32a01fae3afe	2026-12-13 06:33:41.469	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-5884 <-> f69cb9bd-ee8f-4788-91cd-5c1d032da04f	SUCCESS	{"service": "Buying", "propertyId": "f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "seekerName": "Guest Seeker", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "3 BHK INDEPENDENT HOUSE in Marathahalli", "seekerContact": "9988776655", "adminAlertSent": true, "requirementCode": "REQ-2026-5884", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=f69cb9bd-ee8f-4788-91cd-5c1d032da04f", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=a06ea811-de0e-4f26-9a0b-24e6d4e6f193"}	\N	\N
68105ea2-8b15-43cc-a872-498a747b6d2f	2026-12-13 06:33:41.65	a2c93bb2-d2de-45be-9641-197372657fd6	Kavita Jain	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1120 <-> 79836a59-4ee9-47d5-846f-1742fb05aee6	SUCCESS	{"service": "Buying", "propertyId": "79836a59-4ee9-47d5-846f-1742fb05aee6", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9845678901", "propertyTitle": "4 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1120", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=79836a59-4ee9-47d5-846f-1742fb05aee6", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=69edf76e-a019-4bdb-a37a-3264e15fbeb9"}	\N	\N
f44e4136-906c-479a-9de8-2e99c76facdb	2026-12-13 06:33:41.671	a2c93bb2-d2de-45be-9641-197372657fd6	Kavita Jain	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> 79836a59-4ee9-47d5-846f-1742fb05aee6	SUCCESS	{"service": "Buying", "propertyId": "79836a59-4ee9-47d5-846f-1742fb05aee6", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9845678901", "propertyTitle": "4 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=79836a59-4ee9-47d5-846f-1742fb05aee6", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
786b85b5-e1dc-4390-844d-29eb40c4b47c	2026-12-13 06:33:41.695	a2c93bb2-d2de-45be-9641-197372657fd6	Kavita Jain	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1801 <-> 79836a59-4ee9-47d5-846f-1742fb05aee6	SUCCESS	{"service": "Buying", "propertyId": "79836a59-4ee9-47d5-846f-1742fb05aee6", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 4 BHK", "ownerContact": "9845678901", "propertyTitle": "4 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-1801", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=79836a59-4ee9-47d5-846f-1742fb05aee6", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=698f17b4-f0f5-460b-8d28-475c247af75c"}	\N	\N
0c0b9b9c-c1a8-48a8-b653-0cbfe28ac8e2	2026-12-13 06:33:41.723	a2c93bb2-d2de-45be-9641-197372657fd6	Kavita Jain	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-2828 <-> 79836a59-4ee9-47d5-846f-1742fb05aee6	SUCCESS	{"service": "Buying", "propertyId": "79836a59-4ee9-47d5-846f-1742fb05aee6", "seekerName": "Guest Seeker", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9845678901", "propertyTitle": "4 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9988776655", "adminAlertSent": true, "requirementCode": "REQ-2026-2828", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=79836a59-4ee9-47d5-846f-1742fb05aee6", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=3ef821e1-8a97-4cf7-9dd3-f4027c64c3cb"}	\N	\N
6154d3ba-6b9c-4246-beed-c4756c83c8cc	2026-12-13 06:33:41.746	a2c93bb2-d2de-45be-9641-197372657fd6	Kavita Jain	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-5884 <-> 79836a59-4ee9-47d5-846f-1742fb05aee6	SUCCESS	{"service": "Buying", "propertyId": "79836a59-4ee9-47d5-846f-1742fb05aee6", "seekerName": "Guest Seeker", "matchReason": "Service (Buying) • City (Bengaluru) • Category (House)", "ownerContact": "9845678901", "propertyTitle": "4 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9988776655", "adminAlertSent": true, "requirementCode": "REQ-2026-5884", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=79836a59-4ee9-47d5-846f-1742fb05aee6", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=a06ea811-de0e-4f26-9a0b-24e6d4e6f193"}	\N	\N
5d05b700-ec76-4eaa-b3df-a024ee8f0d86	2026-12-13 06:33:41.787	c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	Amit Sharma	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-2026-3255 <-> 25b10d8f-a473-4108-b4a3-c5f9a35eb0a1	SUCCESS	{"service": "Leasing", "propertyId": "25b10d8f-a473-4108-b4a3-c5f9a35eb0a1", "seekerName": "Rajesh Kumar", "matchReason": "Service (Leasing) • Category (House) • 1 BHK", "ownerContact": "9812345670", "propertyTitle": "1 BHK VILLA in Hyderabad South", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-3255", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=25b10d8f-a473-4108-b4a3-c5f9a35eb0a1", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=f90e5e30-7e7a-440f-a76e-1e9889ab93e7"}	\N	\N
765a8681-9b26-4297-87b0-c6a232ef819e	2026-12-13 06:33:41.828	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 0abf321d-7e89-4d9a-ad54-4145a28b69e2	SUCCESS	{"service": "Buying", "propertyId": "0abf321d-7e89-4d9a-ad54-4145a28b69e2", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Mumbai Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0abf321d-7e89-4d9a-ad54-4145a28b69e2", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
25466549-19bd-4b1b-9d2a-06c406a673ef	2026-12-13 06:33:41.86	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> 0abf321d-7e89-4d9a-ad54-4145a28b69e2	SUCCESS	{"service": "Buying", "propertyId": "0abf321d-7e89-4d9a-ad54-4145a28b69e2", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Mumbai Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0abf321d-7e89-4d9a-ad54-4145a28b69e2", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
4d594fd0-a06b-49fd-8eef-a73bd48aefef	2026-12-13 06:33:41.922	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 0eb2de4f-7f59-45cd-b826-98587d328ed3	SUCCESS	{"service": "Buying", "propertyId": "0eb2de4f-7f59-45cd-b826-98587d328ed3", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Delhi Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0eb2de4f-7f59-45cd-b826-98587d328ed3", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
57265dcf-e0bf-4a77-acef-44004408b2ab	2026-12-13 06:33:41.947	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> 0eb2de4f-7f59-45cd-b826-98587d328ed3	SUCCESS	{"service": "Buying", "propertyId": "0eb2de4f-7f59-45cd-b826-98587d328ed3", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Delhi Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=0eb2de4f-7f59-45cd-b826-98587d328ed3", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
5a15ae3c-6059-4caa-a18a-ed68abbc7f41	2026-12-13 06:33:42.027	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	SUCCESS	{"service": "Buying", "propertyId": "951dd90a-cc1e-46cc-acc5-54a8fc9aa79c", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=951dd90a-cc1e-46cc-acc5-54a8fc9aa79c", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
9bc100dc-343a-493d-82f4-0376638a420c	2026-12-13 06:33:42.059	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> 951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	SUCCESS	{"service": "Buying", "propertyId": "951dd90a-cc1e-46cc-acc5-54a8fc9aa79c", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Hyderabad Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=951dd90a-cc1e-46cc-acc5-54a8fc9aa79c", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
742d2c38-c013-4977-a5c1-31fdb851ea93	2026-12-13 06:33:42.129	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 634ce05d-fbcf-4ba2-808c-6de5fac46614	SUCCESS	{"service": "Buying", "propertyId": "634ce05d-fbcf-4ba2-808c-6de5fac46614", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Chennai Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=634ce05d-fbcf-4ba2-808c-6de5fac46614", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
8f7d1d1f-bfce-468d-b42f-34e7f314a410	2026-12-13 06:33:42.149	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> 634ce05d-fbcf-4ba2-808c-6de5fac46614	SUCCESS	{"service": "Buying", "propertyId": "634ce05d-fbcf-4ba2-808c-6de5fac46614", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Chennai Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=634ce05d-fbcf-4ba2-808c-6de5fac46614", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
0e81b69d-76ad-40cd-b133-015987037c5c	2026-12-13 06:33:42.195	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 5ffe02e0-aec8-4ff0-bc82-e32629a415ab	SUCCESS	{"service": "Buying", "propertyId": "5ffe02e0-aec8-4ff0-bc82-e32629a415ab", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Pune Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=5ffe02e0-aec8-4ff0-bc82-e32629a415ab", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
0e92951c-68e3-45cc-951c-62293a0a5531	2026-12-13 06:33:42.219	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> 5ffe02e0-aec8-4ff0-bc82-e32629a415ab	SUCCESS	{"service": "Buying", "propertyId": "5ffe02e0-aec8-4ff0-bc82-e32629a415ab", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Pune Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=5ffe02e0-aec8-4ff0-bc82-e32629a415ab", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
9cae72ed-f211-4c53-8467-c6bdc533d5d8	2026-12-13 06:33:42.27	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 8b1e25ce-31da-414f-b403-2b17c98812f7	SUCCESS	{"service": "Buying", "propertyId": "8b1e25ce-31da-414f-b403-2b17c98812f7", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Kolkata Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=8b1e25ce-31da-414f-b403-2b17c98812f7", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
06153329-bb1e-4756-a89c-a74df9f3809a	2026-12-13 06:33:42.296	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> 8b1e25ce-31da-414f-b403-2b17c98812f7	SUCCESS	{"service": "Buying", "propertyId": "8b1e25ce-31da-414f-b403-2b17c98812f7", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Kolkata Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=8b1e25ce-31da-414f-b403-2b17c98812f7", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
31acd975-3d94-4bc0-a80b-926b863293f6	2026-12-13 06:33:42.352	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	SUCCESS	{"service": "Buying", "propertyId": "e894cf91-0dd5-43a4-b412-8b2b1f8ae15b", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Ahmedabad Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e894cf91-0dd5-43a4-b412-8b2b1f8ae15b", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
0e7769b7-af3f-461e-8983-1b8ecbc49a62	2026-12-13 06:33:42.373	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	SUCCESS	{"service": "Buying", "propertyId": "e894cf91-0dd5-43a4-b412-8b2b1f8ae15b", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Ahmedabad Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=e894cf91-0dd5-43a4-b412-8b2b1f8ae15b", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
b0284755-4ed4-41fd-b05c-2087c1599cd1	2026-12-13 06:33:42.459	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-1096 <-> 52f135bf-088a-47d2-a338-97acfdd583b4	SUCCESS	{"service": "Buying", "propertyId": "52f135bf-088a-47d2-a338-97acfdd583b4", "seekerName": "Pooja Verma", "matchReason": "Service (Buying) • City (Gurugram) • Category (House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Gurugram Central", "seekerContact": "9711223344", "adminAlertSent": true, "requirementCode": "REQ-2026-1096", "matchedParameters": ["Service", "City", "Category"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=52f135bf-088a-47d2-a338-97acfdd583b4", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c5bbd55a-c6a8-4b14-b27c-1ca244423ca1"}	\N	\N
74bc9078-e02a-437e-aed2-638e9415c91e	2026-12-13 06:33:42.495	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 52f135bf-088a-47d2-a338-97acfdd583b4	SUCCESS	{"service": "Buying", "propertyId": "52f135bf-088a-47d2-a338-97acfdd583b4", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Gurugram Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=52f135bf-088a-47d2-a338-97acfdd583b4", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
92248d3e-106b-49c9-bbef-651bbd9b4be6	2026-12-13 06:33:42.547	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> 52f135bf-088a-47d2-a338-97acfdd583b4	SUCCESS	{"service": "Buying", "propertyId": "52f135bf-088a-47d2-a338-97acfdd583b4", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Gurugram Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=52f135bf-088a-47d2-a338-97acfdd583b4", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
326a465f-b081-400b-a567-f533f18348f5	2026-12-13 06:33:42.596	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 19a21c4c-444b-46ed-8b89-f50ae80fd2fe	SUCCESS	{"service": "Buying", "propertyId": "19a21c4c-444b-46ed-8b89-f50ae80fd2fe", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Noida Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=19a21c4c-444b-46ed-8b89-f50ae80fd2fe", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
29dc1bdd-30a7-4919-8808-3012460283f9	2026-12-13 06:33:42.617	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> 19a21c4c-444b-46ed-8b89-f50ae80fd2fe	SUCCESS	{"service": "Buying", "propertyId": "19a21c4c-444b-46ed-8b89-f50ae80fd2fe", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Noida Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=19a21c4c-444b-46ed-8b89-f50ae80fd2fe", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
49bd5e48-be6a-4f1b-903d-55d6271b0238	2026-12-13 06:33:42.653	dd0d980f-37af-4da8-be35-f9a99adc3ebd	Vikram Singh	SELLER	LEASING_REQUIREMENT_MET_ALERT	\N	Leasing Matcher	REQ-2026-7434 <-> cca575a4-5d04-4862-91b9-62f74609f4be	SUCCESS	{"service": "Leasing", "propertyId": "cca575a4-5d04-4862-91b9-62f74609f4be", "seekerName": "Rizwanemohammad Husen", "matchReason": "Service (Leasing) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK VILLA in Kochi South", "seekerContact": "09900167168", "adminAlertSent": true, "requirementCode": "REQ-2026-7434", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=cca575a4-5d04-4862-91b9-62f74609f4be", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=c542ed5c-16b7-4180-814f-9db5fc2cb879"}	\N	\N
be29e5c8-8c18-450c-ad65-7c95b7c71d26	2026-12-13 06:33:42.685	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-6633 <-> 14e03b06-ef7f-4985-9fcf-e45be502de4d	SUCCESS	{"service": "Buying", "propertyId": "14e03b06-ef7f-4985-9fcf-e45be502de4d", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • 2 BHK", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Kochi Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-6633", "matchedParameters": ["Service", "Category", "BHK"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=14e03b06-ef7f-4985-9fcf-e45be502de4d", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=af41c829-b0f2-499d-8dcb-4e678d01531f"}	\N	\N
01dcd069-67ee-4112-a6ea-3a0a05fe507a	2026-12-13 06:33:42.703	99031beb-8bc4-4635-ba71-89377d8a8023	Priya Patel	SELLER	BUYING_REQUIREMENT_MET_ALERT	\N	Buying Matcher	REQ-2026-8106 <-> 14e03b06-ef7f-4985-9fcf-e45be502de4d	SUCCESS	{"service": "Buying", "propertyId": "14e03b06-ef7f-4985-9fcf-e45be502de4d", "seekerName": "Rajesh Kumar", "matchReason": "Service (Buying) • Category (House) • Subcategory (Independent House)", "ownerContact": "9823456789", "propertyTitle": "2 BHK INDEPENDENT HOUSE in Kochi Central", "seekerContact": "9876543210", "adminAlertSent": true, "requirementCode": "REQ-2026-8106", "matchedParameters": ["Service", "Category", "Subcategory"], "sellerPropertyLink": "http://localhost:3001/admin/properties?editId=14e03b06-ef7f-4985-9fcf-e45be502de4d", "requirementDetailsLink": "http://localhost:3001/admin/requirements?reqId=218fa1b8-3e43-4880-94bc-a4c89f6c9a53"}	\N	\N
cb7917c5-860a-4558-898d-017f9398e30e	2026-12-13 10:10:24.726	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin	ADMIN	SWITCH_PLATFORM_DATA_MODE	\N	\N	platform_data_mode	SUCCESS	{"newMode": "ACTUAL", "previousMode": "DEMO", "demoLoginEnabled": false, "actualDataEnabled": true}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36
82584576-573f-49aa-865e-0b7a47f50749	2026-12-13 10:11:43.458	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin	ADMIN	SWITCH_PLATFORM_DATA_MODE	\N	\N	platform_data_mode	SUCCESS	{"newMode": "DEMO", "previousMode": "ACTUAL", "demoLoginEnabled": true, "actualDataEnabled": false}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36
6fe2c25a-4bc8-48be-8455-9794ef2561e8	2026-12-13 10:22:13.256	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin	ADMIN	SWITCH_PLATFORM_DATA_MODE	\N	\N	platform_data_mode	SUCCESS	{"newMode": "ACTUAL", "previousMode": "DEMO", "demoLoginEnabled": false, "actualDataEnabled": true}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36
71125f5b-4594-45e3-949e-7a50832ca760	2026-12-13 12:25:16.756	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin	ADMIN	SWITCH_PLATFORM_DATA_MODE	\N	\N	platform_data_mode	SUCCESS	{"newMode": "DEMO", "previousMode": "ACTUAL", "demoLoginEnabled": true, "actualDataEnabled": false}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36
\.


--
-- Data for Name: City; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."City" (id, name, slug, "createdAt") FROM stdin;
717e611e-29d8-4fc2-8516-7a564cc4f266	Bengaluru	bengaluru	2026-10-17 09:49:07.224
23390335-1e2d-472a-a647-45d22e535db8	Mumbai	mumbai	2026-10-17 09:49:07.226
4a1dcaca-f3d4-46da-8e4f-0e20584ed40e	Delhi	delhi	2026-10-17 09:49:07.226
161d2278-d887-497f-bf02-9d6b8522d455	Hyderabad	hyderabad	2026-10-17 09:49:07.227
fd991073-4719-40ce-bb08-5fe87ce4b7e5	Chennai	chennai	2026-10-17 09:49:07.228
c331e0db-9669-4d70-b988-84d3624289b4	Pune	pune	2026-10-17 09:49:07.23
28178754-1074-4591-95ca-3adbe0abba10	Kolkata	kolkata	2026-10-17 09:49:07.23
45228df8-2091-46d3-8528-5774decc14b7	Ahmedabad	ahmedabad	2026-10-17 09:49:07.231
1aecf6e2-0020-44b5-8ac6-afbb8e082fca	Gurugram	gurugram	2026-10-17 09:49:07.231
630a6e73-5220-4b09-9035-2dc86f97a3f6	Noida	noida	2026-10-17 09:49:07.231
39992303-d3f7-4dfb-a06e-3f6b055427ff	Kochi	kochi	2026-10-17 09:49:07.232
90c1f207-ab39-404a-b0df-7043de549b6a	Bangalore	bangalore-pkd2	2026-10-20 06:28:38.848
03d2e076-01c6-4eb1-bb8c-d0ad4b38e92c	Mysore	mysore-wbk1	2026-10-20 06:49:07.567
a98df64d-5ec7-4449-a499-66e639691960	Hubli	hubli-sa5i	2026-10-20 06:51:56.744
0f10f687-f849-45d3-9e54-550def4a323c	hublli	hublli-tyob	2026-10-20 07:40:40.923
d40c9f2e-6045-413f-840b-806c49c4a434	Dharwad	dharwad-dr72	2026-10-20 09:54:51.294
\.


--
-- Data for Name: Conversation; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Conversation" (id, "propertyId", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Enquiry; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Enquiry" (id, "propertyId", "senderId", name, email, phone, message, status, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Favourite; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Favourite" (id, "userId", "propertyId", "createdAt") FROM stdin;
\.


--
-- Data for Name: Locality; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Locality" (id, name, slug, "cityId", "createdAt") FROM stdin;
88918705-03a0-4ec6-aa82-518b2164fb15	Whitefield	whitefield	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.232
f8fa4683-d686-43ee-baf6-207c50d92593	Koramangala	koramangala	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.234
1a585fff-638f-4adc-9041-f9f5d5111b15	Indiranagar	indiranagar	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.235
318ed312-ed90-484f-b638-33df3c8f087a	HSR Layout	hsr-layout	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.236
89d8c868-4a3b-4680-821f-b52450c7a339	Electronic City	electronic-city	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.237
2143d0ed-d62f-4005-93ce-91870401df87	Hebbal	hebbal	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.238
8ca5407c-7f46-4316-89c2-85634a8d2330	Yelahanka	yelahanka	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.239
2a7a64a4-9ea1-45c8-b4a8-380280298ba9	Jayanagar	jayanagar	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.24
a0f71cce-b2c6-4e82-84c7-425caa3025cb	JP Nagar	jp-nagar	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.24
d358060a-8442-4d01-8408-10c4e6f4dc5a	BTM Layout	btm-layout	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.241
e735f7c5-8719-48ed-824f-a530dac7d9bc	Marathahalli	marathahalli	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.241
9010105b-d100-49d4-9bd4-cac1f617915c	Sarjapur Road	sarjapur-road	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.242
c156cc2a-bc42-48c4-a121-366e5d077349	Bellandur	bellandur	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.242
2438eb28-65ea-4818-8d0d-0c29c1d55c34	Banashankari	banashankari	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.242
45d6038f-f22b-4ec7-90da-6c4511070cc3	Kengeri	kengeri	717e611e-29d8-4fc2-8516-7a564cc4f266	2026-10-17 09:49:07.243
9c2a5865-b995-4dff-812e-c9b52983e3a9	Mumbai Central	mumbai-central	23390335-1e2d-472a-a647-45d22e535db8	2026-10-17 09:49:07.244
d0a20363-a1ae-48bd-b3e0-904480899fe0	Mumbai South	mumbai-south	23390335-1e2d-472a-a647-45d22e535db8	2026-10-17 09:49:07.245
44545a1e-80ce-463e-9068-7e402d4ad7fa	Delhi Central	delhi-central	4a1dcaca-f3d4-46da-8e4f-0e20584ed40e	2026-10-17 09:49:07.246
aa1d1ff5-1380-4933-92c2-355091d81cb1	Delhi South	delhi-south	4a1dcaca-f3d4-46da-8e4f-0e20584ed40e	2026-10-17 09:49:07.247
afb70791-50a7-49f0-822e-9c73586a8a06	Hyderabad Central	hyderabad-central	161d2278-d887-497f-bf02-9d6b8522d455	2026-10-17 09:49:07.248
91bd3920-8e2b-4667-8c7a-326df3223675	Hyderabad South	hyderabad-south	161d2278-d887-497f-bf02-9d6b8522d455	2026-10-17 09:49:07.248
e3e8aaac-f915-428b-b23f-75ab28c05318	Chennai Central	chennai-central	fd991073-4719-40ce-bb08-5fe87ce4b7e5	2026-10-17 09:49:07.249
6a0757e7-9ded-4ffe-ba74-4047e4f537d5	Chennai South	chennai-south	fd991073-4719-40ce-bb08-5fe87ce4b7e5	2026-10-17 09:49:07.249
86b45432-f6e4-494e-9e19-f9495f2cc3b6	Pune Central	pune-central	c331e0db-9669-4d70-b988-84d3624289b4	2026-10-17 09:49:07.25
a9694c99-d021-432d-a82d-bd9f39ec1abf	Pune South	pune-south	c331e0db-9669-4d70-b988-84d3624289b4	2026-10-17 09:49:07.25
8f13d5f2-b6c3-49a2-bc25-8c606d8b21fb	Kolkata Central	kolkata-central	28178754-1074-4591-95ca-3adbe0abba10	2026-10-17 09:49:07.251
b304fbb7-09e1-4469-be28-076ba7c3c81f	Kolkata South	kolkata-south	28178754-1074-4591-95ca-3adbe0abba10	2026-10-17 09:49:07.251
c2217346-8a21-44f2-b327-1e165dc48571	Ahmedabad Central	ahmedabad-central	45228df8-2091-46d3-8528-5774decc14b7	2026-10-17 09:49:07.252
e8039f64-a527-4739-86ae-aadbdfac84d5	Ahmedabad South	ahmedabad-south	45228df8-2091-46d3-8528-5774decc14b7	2026-10-17 09:49:07.252
fc2bfd1a-95c5-4f8e-8f83-a97d1f60a9bf	Gurugram Central	gurugram-central	1aecf6e2-0020-44b5-8ac6-afbb8e082fca	2026-10-17 09:49:07.252
ec113e2a-870b-4428-bc33-ee8d69f7783a	Gurugram South	gurugram-south	1aecf6e2-0020-44b5-8ac6-afbb8e082fca	2026-10-17 09:49:07.253
3c627cfe-2321-442d-8400-ce376a085675	Noida Central	noida-central	630a6e73-5220-4b09-9035-2dc86f97a3f6	2026-10-17 09:49:07.253
b6184d67-f160-4b45-8713-46c22604475a	Noida South	noida-south	630a6e73-5220-4b09-9035-2dc86f97a3f6	2026-10-17 09:49:07.254
fcb91ebc-13e6-4ae6-bd39-a3e8b135b366	Kochi Central	kochi-central	39992303-d3f7-4dfb-a06e-3f6b055427ff	2026-10-17 09:49:07.254
67c0d0fd-0e7b-4b97-abc4-fdb487417590	Kochi South	kochi-south	39992303-d3f7-4dfb-a06e-3f6b055427ff	2026-10-17 09:49:07.254
d34e8718-e794-43a2-9749-7801ff00a798	Indiranagar	indiranagar-oy49	90c1f207-ab39-404a-b0df-7043de549b6a	2026-10-20 06:28:38.861
6bbfe059-78b7-45f9-9952-88360e9e8fcc	Chakan MIDC	chakan-midc-css8	c331e0db-9669-4d70-b988-84d3624289b4	2026-10-20 06:28:38.916
e5b7184f-8d3c-4322-8195-a0bd00848fbe	Sadashivanagar	sadashivanagar-pkes	90c1f207-ab39-404a-b0df-7043de549b6a	2026-10-20 06:49:07.494
9eb5d17c-ae3a-46b2-a70d-7d5c5e5797f6	Vijayanagar	vijayanagar-fxav	03d2e076-01c6-4eb1-bb8c-d0ad4b38e92c	2026-10-20 06:49:07.57
5bd523ad-5831-4c22-86d5-3ebec91479ed	Madni Colony	madni-colony-h8ek	a98df64d-5ec7-4449-a499-66e639691960	2026-10-20 06:51:56.756
8601c524-e034-405f-bf0b-5881c33c57c8	madni colony	madni-colony-2lyh	0f10f687-f849-45d3-9e54-550def4a323c	2026-10-20 07:40:40.965
c279c19e-cd66-464b-aa05-d387e50ed81f	Rajatgiri	rajatgiri-c33x	d40c9f2e-6045-413f-840b-806c49c4a434	2026-10-20 09:54:51.335
f9cd34bc-8da7-4c9f-9c76-c3d6788d55b4	MG Road	mg-road	90c1f207-ab39-404a-b0df-7043de549b6a	2026-10-20 13:55:08.131
ad5120f8-36b1-45b1-8a71-833feed5fddc	madani colony	madani-colony-1692	a98df64d-5ec7-4449-a499-66e639691960	2026-10-20 14:34:31.695
\.


--
-- Data for Name: Message; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Message" (id, "conversationId", "senderId", "receiverId", content, "isRead", "createdAt") FROM stdin;
\.


--
-- Data for Name: Notification; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Notification" (id, "userId", type, message, "isRead", "createdAt") FROM stdin;
438aab52-4274-46a6-ba85-bba7bc3528b8	876cba10-abb8-4741-bfb8-0290d86579e6	ADMIN_ALERT	New Buying Requirement [REQ-2026-8169] for Houses (Villa) in Bengaluru, Sarjapur Road [4 BHK, Custom 5 BHK]. Contact: 9876543210 / buyer.guest@example.com	f	2026-10-18 19:24:27.65
d8b36700-a7ec-491e-9b48-a2e70a33e6bd	876cba10-abb8-4741-bfb8-0290d86579e6	ADMIN_ALERT	New Buying Requirement [REQ-2026-5323] for Lands (Plots) in Hyderabad, Gachibowli [Size: 2400 sq.ft (40x60)]. Contact: 9123456780	f	2026-10-18 19:24:27.739
72259011-1788-45bd-b0fd-f44ef3f95900	876cba10-abb8-4741-bfb8-0290d86579e6	ADMIN_ALERT	New Buying Requirement [REQ-2026-3380] for Industrial (Industrial Building) in Pune, Hinjewadi Phase 2 [Purpose: Automobile Spare Parts Warehousing & Logistics]. Contact: 9811223344	f	2026-10-18 19:24:27.799
837a56aa-2412-4423-ade9-183d4bb378e5	876cba10-abb8-4741-bfb8-0290d86579e6	ADMIN_ALERT	New Buying Requirement [REQ-2026-7898] for Houses (Villa) in Bengaluru, Sarjapur Road [4 BHK, Custom 5 BHK]. Contact: 9876543210 / buyer.guest@example.com	f	2026-10-18 19:24:56.253
421861d1-2916-40ae-b430-94813f03fb4c	876cba10-abb8-4741-bfb8-0290d86579e6	ADMIN_ALERT	New Buying Requirement [REQ-2026-3012] for Lands (Plots) in Hyderabad, Gachibowli [Size: 2400 sq.ft (40x60)]. Contact: 9123456780	f	2026-10-18 19:24:56.299
9abdfe70-c8df-407e-b3df-5543e43a2b1e	876cba10-abb8-4741-bfb8-0290d86579e6	ADMIN_ALERT	New Buying Requirement [REQ-2026-7052] for Industrial (Industrial Building) in Pune, Hinjewadi Phase 2 [Purpose: Automobile Spare Parts Warehousing & Logistics]. Contact: 9811223344	f	2026-10-18 19:24:56.347
7f1650b1-e738-4fbe-ae54-5f85dabf037e	876cba10-abb8-4741-bfb8-0290d86579e6	ADMIN_ALERT	New Buying Requirement [REQ-2026-3780] for Commercial (Hotel) in Mumbai, Andheri East [45 Rooms]. Contact: 9988776655	f	2026-10-18 19:24:56.405
969d2ea5-4d04-4896-80f1-07100c865569	876cba10-abb8-4741-bfb8-0290d86579e6	ADMIN_ALERT	New Buying Requirement [REQ-2026-1096] for Houses (Studio Apartment) in Gurugram, Cyber City. Contact: 9711223344	f	2026-10-18 19:24:56.456
9c5bb007-3321-49a3-9e71-9ff7a5413029	876cba10-abb8-4741-bfb8-0290d86579e6	ADMIN_ALERT	New Buying Requirement [REQ-2026-1120] for Houses (Apartment Flat) in Bengaluru, Indiranagar [3 BHK]. Contact: 9876543210 / admin@rentahouse.in	f	2026-10-18 19:25:42.414
5e65e77c-099b-40a5-9a62-86766cbc3bdc	876cba10-abb8-4741-bfb8-0290d86579e6	ADMIN_ALERT	New Buying Requirement [REQ-2026-9255] for Houses (Bungalow) in Bengaluru, HSR Layout [4 BHK]. Contact: 9988771122 / admin@rentahouse.in	f	2026-10-18 19:37:00.945
da673aca-2076-4c81-a51b-5759a2900601	876cba10-abb8-4741-bfb8-0290d86579e6	PROPERTY_APPROVED	Congratulations! Your property listing: "1 BHK Apartment Flat for Sale in Madni Colony, Hubli" has been verified and is now ACTIVE.	f	2026-10-20 06:53:01.323
bee4ecb4-1d8a-4012-8e33-2dff44ebfec3	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "Luxury 3 BHK Flat in Indiranagar Test Listing" matched Buyer Requirement REQ-2026-1120 on: Location, Category, Subcategory, BHK.	f	2026-10-20 07:33:24.276
740ecc54-8f76-45aa-bd4b-06b5e5a330d5	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "Luxury 3 BHK Flat in Indiranagar Test Listing" matched Buyer Requirement REQ-2026-9613 on: Category, Subcategory.	f	2026-10-20 07:33:24.284
0a4f17a4-c65e-43b6-aae0-0db166b7fcd6	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "Luxury 3 BHK Flat in Indiranagar Test Listing" matched Buyer Requirement REQ-2026-6633 on: Category, Subcategory.	f	2026-10-20 07:33:24.288
8255c182-cb5a-48a9-a400-06ade3845502	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "Luxury 3 BHK Flat in Indiranagar Test Listing" matched Buyer Requirement REQ-TEST-4842 on: City, Location, Category, Subcategory, BHK, Budget.	f	2026-10-20 07:33:24.292
f06d272e-2129-4ccb-9801-12bb13a6f8a4	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "Luxury 3 BHK Flat in Indiranagar Test Listing" matched Buyer Requirement REQ-TEST-4231 on: City, Location, Category, Subcategory, BHK, Budget.	f	2026-10-20 07:33:24.296
d81235ea-a3bd-41f7-bd7e-fa5a82457f60	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "1 BHK Apartment Flat for Sale in madni colony, hublli" matched Buyer Requirement REQ-TEST-4842 on: Category, Subcategory, Budget.	f	2026-10-20 07:40:41.104
c535c098-baa2-4921-99ef-19fef80efd70	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "1 BHK Apartment Flat for Sale in madni colony, hublli" matched Buyer Requirement REQ-2026-1120 on: Category, Subcategory.	f	2026-10-20 07:40:41.16
4633e0b3-3797-4561-a0cc-69a5885cd7e2	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "1 BHK Apartment Flat for Sale in madni colony, hublli" matched Buyer Requirement REQ-2026-9613 on: City, Location, Category, Subcategory, BHK.	f	2026-10-20 07:40:41.191
9b859a51-5b80-4ef8-86a6-f66c50081143	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "1 BHK Apartment Flat for Sale in madni colony, hublli" matched Buyer Requirement REQ-2026-6633 on: Location, Category, Subcategory.	f	2026-10-20 07:40:41.215
10925a8d-9c59-4ed2-b5cd-1531ff1f463c	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "1 BHK Apartment Flat for Sale in Madni Colony, Hubli" matched Buyer Requirement REQ-2026-8106 on: Category, BHK.	f	2026-10-20 09:52:59.435
de5b8817-3a4f-449f-b4f1-ae7da72b0f49	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "1 BHK Apartment Flat for Sale in madni colony, hublli" matched Buyer Requirement REQ-2026-8106 on: Category, BHK.	f	2026-10-20 09:52:59.494
3d182215-36c3-4f80-b1da-a10caa125784	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "1 BHK Independent House for Sale in Rajatgiri, Dharwad" matched Buyer Requirement REQ-2026-1801 on: City, Location, Category.	f	2026-10-20 09:54:51.692
635f6da7-94a2-4053-8877-82bcb9837e4a	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "1 BHK Independent House for Sale in Rajatgiri, Dharwad" matched Buyer Requirement REQ-2026-9613 on: Category, BHK.	f	2026-10-20 09:54:51.75
6f60f1ae-a030-4b9c-9107-fdf4670f026a	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Requirement Met! Property "1 BHK Independent House for Sale in Rajatgiri, Dharwad" matched Buyer Requirement REQ-2026-8106 on: City, Location, Category, Subcategory, BHK.	f	2026-10-20 09:54:51.848
796e97f6-0b6e-4a5c-8c95-255d7b88f6cd	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Renting Requirement Met! Property "3 BHK Luxury Flat in Indiranagar [Test 86039]" matched Requirement REQ-RENT-86039 on: Service, City, Location, Category, Subcategory, BHK, Rental Budget.	f	2026-10-20 13:54:46.128
4be694ee-2361-4dd0-b0b8-34699684c48d	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "Commercial Complex on MG Road [Test 08135]" matched Requirement REQ-LEASE-COMM-08135 on: Service, City, Location, Category, Subcategory, Lease Budget.	f	2026-10-20 13:55:08.179
b0c73cd6-9319-4081-952e-9da4d7df7232	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "4 BHK CO LIVING in Jayanagar" matched Requirement REQ-2026-8169 on: Service, City, BHK.	f	2026-10-20 14:33:07.22
08908db8-fe39-4fb4-b1dc-c4f327a95e7b	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "4 BHK CO LIVING in Jayanagar" matched Requirement REQ-2026-7898 on: Service, City, BHK.	f	2026-10-20 14:33:07.265
2a28e8bc-258c-4375-8ea2-f18a568963b4	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "4 BHK CO LIVING in Jayanagar" matched Requirement REQ-2026-9255 on: Service, City, BHK.	f	2026-10-20 14:33:07.293
9357e844-6728-481b-9da0-c977a36e225e	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Luxurious 3 BHK Villa in Sarjapur Road" matched Requirement REQ-2026-7898 on: Service, City, Location.	f	2026-10-20 14:33:07.343
597541c2-1098-4639-8e14-b0bca7980e4f	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Luxurious 3 BHK Villa in Sarjapur Road" matched Requirement REQ-2026-1120 on: Service, City, BHK.	f	2026-10-20 14:33:07.363
5546cae5-555d-4b60-bb13-0d6175b509b1	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Luxurious 3 BHK Villa in Sarjapur Road" matched Requirement REQ-2026-8169 on: Service, City, Location.	f	2026-10-20 14:33:07.387
86b30b7e-8137-4acf-bc20-154a0990f853	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK INDEPENDENT HOUSE in Marathahalli" matched Requirement REQ-2026-1120 on: Service, City, BHK.	f	2026-10-20 14:33:07.443
8381794b-d6cc-47d3-a13b-5e286f740d4a	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "4 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-7898 on: Service, City, BHK.	f	2026-10-20 14:33:07.583
604142bc-8c21-4293-b406-0c688f19354a	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "4 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-9255 on: Service, City, BHK.	f	2026-10-20 14:33:07.61
296a5210-dbc3-4f52-986f-9a1063c95bda	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "4 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-8169 on: Service, City, BHK.	f	2026-10-20 14:33:07.659
3e7ce102-f4ca-467f-b9e8-d759e3d32540	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-5323 on: Service, City, Facing.	f	2026-10-20 14:33:07.755
b9fdbb49-162e-4aa8-a1b8-4ae3ce49dc5b	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-3012 on: Service, City, Facing.	f	2026-10-20 14:33:07.784
ae141799-f64f-4b88-af10-d5d696200fa7	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-TEST-4842 on: Service, City, Location, Category, Subcategory, BHK.	f	2026-10-20 14:33:07.984
95e3fead-c5fc-409b-9992-b17ed5325e95	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-1120 on: Service, Location, Category, Subcategory, BHK.	f	2026-10-20 14:33:08.016
88360668-444a-40b7-823b-afa921879929	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-9613 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.038
b0a5212a-1500-4382-804d-76a33d435ba4	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-6633 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.055
69882db5-3298-4492-b3d9-edb6432c5548	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Industrial Building for Sale in Chakan MIDC, Pune" matched Requirement REQ-2026-3380 on: Service, City, Category, Subcategory.	f	2026-10-20 14:33:08.09
7ca70d7c-f1f5-4221-a5df-19e08ba8cfbe	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Industrial Building for Sale in Chakan MIDC, Pune" matched Requirement REQ-2026-7052 on: Service, City, Category, Subcategory.	f	2026-10-20 14:33:08.11
54b5599f-196a-4ecb-ab7e-df2561b9001d	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-TEST-4842 on: Service, City, Location, Category, Subcategory, BHK.	f	2026-10-20 14:33:08.147
d16cfaa0-30e3-49b8-98b9-cce94d7b9203	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-1120 on: Service, Location, Category, Subcategory, BHK.	f	2026-10-20 14:33:08.164
ee49ff0f-5bdb-41fd-bc3c-16f459afd7d6	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-9613 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.184
f139855d-08b4-4c51-a61a-9daf73b8c7f2	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-6633 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.205
f091993b-4bf8-442f-b6fb-fc4a1dabf149	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Industrial Building for Sale in Chakan MIDC, Pune" matched Requirement REQ-2026-3380 on: Service, City, Category, Subcategory.	f	2026-10-20 14:33:08.258
548e9ce1-2706-4ead-8f63-9f862cd99b8b	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Industrial Building for Sale in Chakan MIDC, Pune" matched Requirement REQ-2026-7052 on: Service, City, Category, Subcategory.	f	2026-10-20 14:33:08.28
bfcf2119-9766-47e1-b3af-ab66356699c7	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-TEST-4842 on: Service, City, Location, Category, Subcategory, BHK.	f	2026-10-20 14:33:08.311
5568c1f1-8197-4671-b462-41f61706b179	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-1120 on: Service, Location, Category, Subcategory, BHK.	f	2026-10-20 14:33:08.333
c3e72baa-be27-45b2-ba44-93f3fa28ba8e	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-9613 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.358
5cf703ae-fba2-485c-93f9-f7ae41ff9627	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-6633 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.39
8a8602b3-c27f-47ae-af08-e523b9d50ba0	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Industrial Building for Sale in Chakan MIDC, Pune" matched Requirement REQ-2026-3380 on: Service, City, Category, Subcategory.	f	2026-10-20 14:33:08.424
ecd64e8d-80be-4ffd-a8e0-8171f6717f6d	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Industrial Building for Sale in Chakan MIDC, Pune" matched Requirement REQ-2026-7052 on: Service, City, Category, Subcategory.	f	2026-10-20 14:33:08.445
8e0913d8-411c-46b8-8d19-da34d809a48b	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Industrial Building for Sale in Chakan MIDC, Pune" matched Requirement REQ-2026-3380 on: Service, City, Category, Subcategory.	f	2026-10-20 14:33:08.486
cf93efb8-14d4-48b7-aa7d-534d5d32d586	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Industrial Building for Sale in Chakan MIDC, Pune" matched Requirement REQ-2026-7052 on: Service, City, Category, Subcategory.	f	2026-10-20 14:33:08.507
ecb2cac9-c249-4f4f-9ed5-5059ac7b3344	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-TEST-4842 on: Service, City, Location, Category, Subcategory, BHK.	f	2026-10-20 14:33:08.54
5ab288cf-b060-42b0-97d4-9a6d1a0503c1	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-1120 on: Service, Location, Category, Subcategory, BHK.	f	2026-10-20 14:33:08.56
1fe007c5-8ce7-45f5-a3f2-a84d6870eb08	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-9613 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.581
6fa2595d-b213-4cf5-8937-b5c45975fd9b	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-6633 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.611
6ae9d7f7-599f-414e-a795-db0e6274defe	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Industrial Building for Sale in Chakan MIDC, Pune" matched Requirement REQ-2026-3380 on: Service, City, Category, Subcategory.	f	2026-10-20 14:33:08.648
e975d443-4a27-4017-9fea-f4bbc6937be8	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Industrial Building for Sale in Chakan MIDC, Pune" matched Requirement REQ-2026-7052 on: Service, City, Category, Subcategory.	f	2026-10-20 14:33:08.679
c4deab09-ea74-4057-85c8-157216efa747	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-TEST-4842 on: Service, City, Location, Category, Subcategory, BHK.	f	2026-10-20 14:33:08.711
dced31c9-2448-42ec-aa81-c7e483f1c3a5	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-1120 on: Service, Location, Category, Subcategory, BHK.	f	2026-10-20 14:33:08.734
269be6a5-9a1b-4842-92cd-a881502aabb9	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-9613 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.761
5e80d005-a7ef-4b84-83d4-74ab0ffd80a1	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Apartment Flat for Sale in Indiranagar, Bangalore" matched Requirement REQ-2026-6633 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.791
cd020d5a-6f33-4f15-8593-736b15ac3081	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Villa for Sale in Sadashivanagar, Bangalore" matched Requirement REQ-2026-7898 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.816
51f0232b-c3cd-4f38-9a47-0cf4870159e4	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Villa for Sale in Sadashivanagar, Bangalore" matched Requirement REQ-2026-2828 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.841
010dcfea-3146-4160-ac17-050bb71de709	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Villa for Sale in Sadashivanagar, Bangalore" matched Requirement REQ-2026-5884 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.864
06d50b53-57e3-4b47-95a8-61f5e9aa7037	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Villa for Sale in Sadashivanagar, Bangalore" matched Requirement REQ-TEST-4842 on: Service, City, Category, BHK.	f	2026-10-20 14:33:08.892
4dced1e1-3998-4173-a195-0530c7087fe0	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Villa for Sale in Sadashivanagar, Bangalore" matched Requirement REQ-2026-1120 on: Service, Category, BHK.	f	2026-10-20 14:33:08.908
b9801338-7ca4-44cd-840c-3f23c30056ba	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK Villa for Sale in Sadashivanagar, Bangalore" matched Requirement REQ-2026-8169 on: Service, Category, Subcategory.	f	2026-10-20 14:33:08.925
bd3b23f9-a946-4e3e-9164-cc892aa100b7	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Plots for Sale in Vijayanagar, Mysore" matched Requirement REQ-2026-5323 on: Service, Category, Subcategory, Size.	f	2026-10-20 14:33:08.955
23dd5280-2e97-49b6-bdcd-418e1c0215bc	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Plots for Sale in Vijayanagar, Mysore" matched Requirement REQ-2026-3012 on: Service, Category, Subcategory, Size.	f	2026-10-20 14:33:08.98
4c840cde-c070-4777-8d20-dfe9e9a21460	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "1 BHK Apartment Flat for Sale in Madni Colony, Hubli" matched Requirement REQ-TEST-4842 on: Service, Category, Subcategory, Budget.	f	2026-10-20 14:33:09.012
65de4393-cb8a-4a4e-9530-7745dd4a7404	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "1 BHK Apartment Flat for Sale in Madni Colony, Hubli" matched Requirement REQ-2026-1120 on: Service, Category, Subcategory.	f	2026-10-20 14:33:09.032
37ef7342-f4b1-466e-95c1-f590e738ec48	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "1 BHK Apartment Flat for Sale in Madni Colony, Hubli" matched Requirement REQ-2026-9613 on: Service, Location, Category, Subcategory, BHK.	f	2026-10-20 14:33:09.07
262904dc-75ad-4982-b13b-d406d32845fd	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "1 BHK Apartment Flat for Sale in Madni Colony, Hubli" matched Requirement REQ-2026-6633 on: Service, City, Location, Category, Subcategory.	f	2026-10-20 14:33:09.095
ededb17c-166f-4ee5-9084-fe9cb3f9fa51	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 PG / Sharing Requirement Met! Property "PG / Sharing Apartment Flat (Per Person) in Rajatgiri, Dharwad" matched Requirement REQ-2026-3338 on: Service, City, Location, Category, Subcategory, BHK, Pricing Basis, Rental Budget, Furnishing, Tenant Type.	f	2026-10-20 15:59:01.48
8c3b0e33-b7d2-4e1b-bd9d-143b8fcd6c3e	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 PG / Sharing Requirement Met! Property "Cozy 1 BHK Flat near Koramangala" matched Requirement REQ-2026-3338 on: Service, Rental Ad, Category, Subcategory, Furnishing, Tenant Type.	f	2026-10-20 16:29:27.993
913ec2ad-b9b2-4553-831c-4504323c2fb1	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 PG / Sharing Requirement Met! Property "Co-Living PG Room in HSR Layout" matched Requirement REQ-2026-3338 on: Service, Rental Ad, Furnishing, Tenant Type.	f	2026-10-20 16:29:28.016
e75bd346-9430-418a-a9ef-8c3aaacb0b57	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 PG / Sharing Requirement Met! Property "2 BHK APARTMENT in BTM Layout" matched Requirement REQ-2026-3338 on: Service, Rental Ad, Category, Subcategory, BHK, Tenant Type.	f	2026-10-20 16:29:28.021
bb99a329-c63d-496e-9ab6-1ee840b68aff	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 PG / Sharing Requirement Met! Property "3 BHK APARTMENT in Delhi South" matched Requirement REQ-2026-3338 on: Service, Rental Ad, Category, Subcategory, Tenant Type.	f	2026-10-20 16:29:28.026
4e5bfe6a-a561-4435-9cea-7006774d7960	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 PG / Sharing Requirement Met! Property "Elegant 2 BHK Apartment in Whitefield" matched Requirement REQ-2026-3338 on: Service, Rental Ad, Category, Subcategory, BHK, Tenant Type.	f	2026-10-20 16:29:28.034
5aa83003-dea6-4fe0-b646-dc47bc74d636	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 PG / Sharing Requirement Met! Property "Apartment Flat available for Rent in madani colony, hubli" matched Requirement REQ-2026-3338 on: Service, Rental Ad, Category, Subcategory, Rental Budget, Tenant Type.	f	2026-10-20 16:29:28.04
4dd9559a-0759-434f-92d9-d600070f8efd	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 PG / Sharing Requirement Met! Property "2 BHK Rental Flat for Rent in Rajatgiri, Dharwad" matched Requirement REQ-2026-3338 on: Service, Rental Ad, City, Location, Category, Subcategory, BHK, Rental Budget, Tenant Type.	f	2026-10-20 16:29:28.047
cf2e4f48-a278-4627-a7fc-8e37396c3647	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "2 BHK VILLA in Mumbai South" matched Requirement REQ-2026-7434 on: Service, Category, BHK.	f	2026-10-28 05:55:19.816
2c95e043-171d-4c7c-bb13-63bc77b22bec	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "2 BHK VILLA in Delhi South" matched Requirement REQ-2026-7434 on: Service, Category, BHK.	f	2026-10-28 05:55:19.958
084fe4f4-d61d-474d-89fa-d382188df976	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "2 BHK VILLA in Hyderabad South" matched Requirement REQ-2026-7434 on: Service, Category, BHK.	f	2026-10-28 05:55:20.072
95a1541d-48d6-47c3-8c12-26317dcc8e87	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "2 BHK VILLA in Chennai South" matched Requirement REQ-2026-7434 on: Service, Category, BHK.	f	2026-10-28 05:55:20.236
f360a3f4-d4ec-47a0-9f44-383cff73b265	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "2 BHK VILLA in Pune South" matched Requirement REQ-2026-7434 on: Service, Category, BHK.	f	2026-10-28 05:55:20.368
69bac21e-34e3-4f0c-9669-ad16482c8b26	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "2 BHK VILLA in Kolkata South" matched Requirement REQ-2026-7434 on: Service, Category, BHK.	f	2026-10-28 05:55:20.53
b15f7945-fa70-43f4-8be6-1b6fcde9c24b	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "2 BHK VILLA in Ahmedabad South" matched Requirement REQ-2026-7434 on: Service, Category, BHK.	f	2026-10-28 05:55:20.618
a1627e24-0ea1-4bd6-bcc4-b7d487a17821	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "2 BHK VILLA in Gurugram South" matched Requirement REQ-2026-7434 on: Service, Category, BHK.	f	2026-10-28 05:55:20.755
cf5496bf-c2c2-4b98-8952-2f6463ad40eb	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "2 BHK VILLA in Noida South" matched Requirement REQ-2026-7434 on: Service, Category, BHK.	f	2026-10-28 05:55:21.044
1eef5cff-0834-4354-9c51-20fe4f45d032	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Koramangala" matched Requirement REQ-2026-7898 on: Service, City, Category.	f	2026-12-13 06:33:40.73
f7932018-2666-497f-90e1-287764bb1ee3	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Koramangala" matched Requirement REQ-2026-9255 on: Service, City, Category.	f	2026-12-13 06:33:40.768
5f88e02b-7d0b-4eb3-9ffd-5ffe52448833	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Koramangala" matched Requirement REQ-2026-1120 on: Service, City, Category.	f	2026-12-13 06:33:40.797
e0718c7c-dfe7-418a-a595-d174e8bd6e52	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Koramangala" matched Requirement REQ-2026-6633 on: Service, Category, BHK.	f	2026-12-13 06:33:40.83
2a5c5217-ce57-4ee2-a02a-81fbc726a3fd	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Koramangala" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:40.859
88cb27ff-c5d6-42d8-bcc1-f0cef8196286	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Koramangala" matched Requirement REQ-2026-8169 on: Service, City, Category.	f	2026-12-13 06:33:40.891
24f2236b-d554-4f20-8cf7-8f4218083436	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Koramangala" matched Requirement REQ-2026-2828 on: Service, City, Category.	f	2026-12-13 06:33:40.942
58b6846e-dcf0-4923-bcb7-0729be5e2ec4	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Koramangala" matched Requirement REQ-2026-5884 on: Service, City, Category.	f	2026-12-13 06:33:40.978
05a88db3-a2d4-48d1-9dca-c9b769cd813e	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Luxurious 3 BHK Villa in Sarjapur Road" matched Requirement REQ-2026-9255 on: Service, City, Category.	f	2026-12-13 06:33:41.11
1e9754c1-f5e1-4f65-a5d9-319da55b8348	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Luxurious 3 BHK Villa in Sarjapur Road" matched Requirement REQ-TEST-4842 on: Service, Category, BHK.	f	2026-12-13 06:33:41.137
4df3902e-69a3-4f61-a790-14a6927eb23c	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Luxurious 3 BHK Villa in Sarjapur Road" matched Requirement REQ-2026-2828 on: Service, City, Category, Subcategory.	f	2026-12-13 06:33:41.175
c171792e-b026-4287-b111-a51566ef10bc	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "Luxurious 3 BHK Villa in Sarjapur Road" matched Requirement REQ-2026-5884 on: Service, City, Category, Subcategory.	f	2026-12-13 06:33:41.202
619af9e7-7964-45e8-8fe5-02c1923bcdc7	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK INDEPENDENT HOUSE in Marathahalli" matched Requirement REQ-2026-7898 on: Service, City, Category.	f	2026-12-13 06:33:41.285
021d31af-c0fb-4525-a8d7-09a66dc0f9ee	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK INDEPENDENT HOUSE in Marathahalli" matched Requirement REQ-2026-9255 on: Service, City, Category.	f	2026-12-13 06:33:41.312
d5ce52da-006a-4399-8b21-9b1e6b03c1da	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK INDEPENDENT HOUSE in Marathahalli" matched Requirement REQ-TEST-4842 on: Service, Category, BHK.	f	2026-12-13 06:33:41.34
06ede97f-7602-4143-8da9-d47170a74f74	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK INDEPENDENT HOUSE in Marathahalli" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:41.373
d2707183-7d1a-415b-9034-eb9f22edbe1f	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK INDEPENDENT HOUSE in Marathahalli" matched Requirement REQ-2026-8169 on: Service, City, Category.	f	2026-12-13 06:33:41.406
cf86c85c-a5a4-4174-a13f-86f43224d883	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK INDEPENDENT HOUSE in Marathahalli" matched Requirement REQ-2026-2828 on: Service, City, Category.	f	2026-12-13 06:33:41.438
6fc4f716-1d61-4792-92a2-0e0591f2c667	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "3 BHK INDEPENDENT HOUSE in Marathahalli" matched Requirement REQ-2026-5884 on: Service, City, Category.	f	2026-12-13 06:33:41.463
c1f09f60-29f3-44c3-9bc9-cc945bb92aa5	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "4 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-1120 on: Service, City, Category.	f	2026-12-13 06:33:41.647
8ab3fa4d-aded-489b-9165-0cbad4c1ee77	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "4 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:41.668
f43093d2-4f0f-424d-ae7b-0ba46bc22d30	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "4 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-1801 on: Service, Category, BHK.	f	2026-12-13 06:33:41.692
b8f7fceb-ab1f-4623-827b-0d3bf7475a98	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "4 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-2828 on: Service, City, Category.	f	2026-12-13 06:33:41.72
719fd531-f5f8-42dd-a0dc-c2861802177d	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "4 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-5884 on: Service, City, Category.	f	2026-12-13 06:33:41.742
bb2903de-9cb9-4274-a7a4-8e04594c304f	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "1 BHK VILLA in Hyderabad South" matched Requirement REQ-2026-3255 on: Service, Category, BHK.	f	2026-12-13 06:33:41.784
1588b092-75bb-446e-a218-42e1500f5aef	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Mumbai Central" matched Requirement REQ-2026-6633 on: Service, Category, BHK.	f	2026-12-13 06:33:41.825
efe17a09-eb51-4a35-aac5-75d6d09c1128	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Mumbai Central" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:41.857
288a687b-ce92-4a92-85c0-f82da228f781	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Delhi Central" matched Requirement REQ-2026-6633 on: Service, Category, BHK.	f	2026-12-13 06:33:41.913
e8a3ec21-897f-469b-9d09-fa14c9397494	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Delhi Central" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:41.944
d8eb4d5a-268e-4280-a8a4-2a24d60906ac	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-6633 on: Service, Category, BHK.	f	2026-12-13 06:33:42.023
cccb2d18-7c20-424f-b1b1-f4f2eebe47d0	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Hyderabad Central" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:42.052
975b1c76-e7be-4e54-ad25-5519e6df1c08	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Chennai Central" matched Requirement REQ-2026-6633 on: Service, Category, BHK.	f	2026-12-13 06:33:42.126
a18cd89f-8d34-4e12-babb-0c2247a10a86	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Chennai Central" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:42.145
db14c530-273f-4afd-bae5-75239ec59fc1	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Pune Central" matched Requirement REQ-2026-6633 on: Service, Category, BHK.	f	2026-12-13 06:33:42.192
75494db8-8f1f-48d6-b8f2-c61a85d4787b	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Pune Central" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:42.214
60a794da-2e9c-4236-ac0e-a08bc8655112	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Kolkata Central" matched Requirement REQ-2026-6633 on: Service, Category, BHK.	f	2026-12-13 06:33:42.266
08428924-f02b-4a61-aa3b-e6228478c01c	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Kolkata Central" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:42.291
ed894a0a-3b2d-4437-8097-a7dd9b2ccd89	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Ahmedabad Central" matched Requirement REQ-2026-6633 on: Service, Category, BHK.	f	2026-12-13 06:33:42.347
23576695-d9f8-4d10-84c0-e4a70365e062	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Ahmedabad Central" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:42.37
608b0cc0-f887-4e08-b693-ef3f04c8bd91	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Gurugram Central" matched Requirement REQ-2026-1096 on: Service, City, Category.	f	2026-12-13 06:33:42.453
e4096abb-8fbf-4031-af9c-5c05854dbd3c	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Gurugram Central" matched Requirement REQ-2026-6633 on: Service, Category, BHK.	f	2026-12-13 06:33:42.49
2cfc5794-0b22-485b-86c6-6c14674d9209	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Gurugram Central" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:42.544
633b691b-d9a7-4f37-a4ec-53a39674d01f	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Noida Central" matched Requirement REQ-2026-6633 on: Service, Category, BHK.	f	2026-12-13 06:33:42.593
d33f151f-46f1-460e-b08e-063ad7399ee8	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Noida Central" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:42.613
283d6c94-3659-4084-953f-dadb9e4df6a5	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Leasing Requirement Met! Property "2 BHK VILLA in Kochi South" matched Requirement REQ-2026-7434 on: Service, Category, BHK.	f	2026-12-13 06:33:42.651
f98310fc-e35e-4968-945e-918dddf65d4f	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Kochi Central" matched Requirement REQ-2026-6633 on: Service, Category, BHK.	f	2026-12-13 06:33:42.68
c06a8399-a4b8-4f38-9e6d-8af28233ddb7	876cba10-abb8-4741-bfb8-0290d86579e6	ENQUIRY	🎯 Buying Requirement Met! Property "2 BHK INDEPENDENT HOUSE in Kochi Central" matched Requirement REQ-2026-8106 on: Service, Category, Subcategory.	f	2026-12-13 06:33:42.7
\.


--
-- Data for Name: Property; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Property" (id, title, slug, description, "transactionType", "propertyType", price, "monthlyRent", "securityDeposit", "maintenanceCharges", "leaseDuration", "priceNegotiable", bhk, bedrooms, bathrooms, balconies, "totalRooms", "carpetArea", "builtUpArea", "superBuiltUpArea", "plotArea", "areaUnit", "floorNumber", "totalFloors", "propertyAge", "possessionStatus", "availableFrom", facing, "furnishingStatus", "coveredParking", "openParking", "ownershipType", "tenantPreference", country, state, "cityId", "localityId", "fullAddress", landmark, pincode, latitude, longitude, "reraId", "isReraApproved", "isVerified", "isFeatured", status, "rejectionReason", "viewCount", "ownerId", "createdAt", "updatedAt", "listedBy", "saleType", "videoUrl", acres, "additionalDetails", "approvedAt", "approvedById", category, "changesRequestedNotes", "contactEmail", "contactNumber", currency, "customBhk", "developerName", "guestName", "hotelRooms", "industrialAreaName", "isGuestSubmission", "landSize", "layoutName", "ownerType", "privateSellingReason", "publishedAt", "siteFacing", "siteSize", subcategory, "pricePerSqFt") FROM stdin;
3d706643-c306-4137-8f3a-75821742e1e4	Cozy 1 BHK Flat near Koramangala	cozy-1-bhk-flat-koramangala-bengaluru	Charming 1 BHK flat perfect for working professionals or couples. Located in a quiet lane just off the bustling Koramangala 80 Feet Road. Fully furnished with AC, TV, bed, and sofa.	RENT	APARTMENT	25000.00	25000.00	100000.00	2000.00	\N	f	1	1	1	1	2	550	620	680	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	FULLY_FURNISHED	0	0	FREEHOLD	BACHELORS	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	f8fa4683-d686-43ee-baf6-207c50d92593	Flat 102, Green Glen Heights, Koramangala 4th Block	Near Maharaja Restaurant	560034	12.9348	77.6189	\N	f	t	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.29	2026-10-17 09:49:07.29	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
b181220c-ade8-4851-855a-9b4219b24e3b	Premium Commercial Office in Hitech City	premium-commercial-office-hitech-city-hyderabad	Fully-furnished dynamic coworking space/office floor in the core of Hyderabad's IT corridor. Features 50 workstations, 3 meeting rooms, high-speed fiber internet, and pantry facilities.	LEASE	OFFICE_SPACE	150000.00	150000.00	600000.00	12000.00	\N	f	\N	0	4	\N	10	3200	3500	\N	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	WEST	FULLY_FURNISHED	3	0	LEASEHOLD	COMPANY	India	Telangana	161d2278-d887-497f-bf02-9d6b8522d455	afb70791-50a7-49f0-822e-9c73586a8a06	Level 6, Cyber Towers, Hitech City, Madhapur	\N	500081	17.4504	78.3809	\N	f	t	t	ACTIVE	\N	0	a2c93bb2-d2de-45be-9641-197372657fd6	2026-10-17 09:49:07.298	2026-10-17 09:49:07.298	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
d3cda819-376c-44b2-9d5b-020469dca00b	Co-Living PG Room in HSR Layout	co-living-pg-room-hsr-layout-bengaluru	Premium single-sharing PG room in a modern co-living space. Rent includes 3 meals daily, weekly housekeeping, high-speed WiFi, laundry, and access to a common lounge.	RENT	CO_LIVING	18000.00	18000.00	36000.00	0.00	\N	f	1	1	1	\N	1	250	\N	\N	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	SOUTH	FULLY_FURNISHED	0	0	FREEHOLD	BACHELORS	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	318ed312-ed90-484f-b638-33df3c8f087a	Building 128, Sector 3, HSR Layout	\N	560102	12.9103	77.6409	\N	f	t	f	ACTIVE	\N	0	c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	2026-10-17 09:49:07.304	2026-10-17 09:49:07.304	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	2 BHK INDEPENDENT HOUSE in Koramangala	2-bhk-independent-house-koramangala-1	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	5400000.00	\N	\N	2200.00	\N	f	2	2	3	2	4	590	700	870	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	f8fa4683-d686-43ee-baf6-207c50d92593	No. 14, Koramangala Main Road, Bengaluru	\N	560011	12.925	77.626	\N	f	f	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.309	2026-10-17 09:49:07.309	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
6e9f432a-c360-4ce6-9b47-a4d155d253e3	3 BHK VILLA in Indiranagar	3-bhk-villa-indiranagar-2	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	22000.00	22000.00	66000.00	2400.00	\N	f	3	3	3	1	5	680	800	990	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	1a585fff-638f-4adc-9041-f9f5d5111b15	No. 28, Indiranagar Main Road, Bengaluru	\N	560012	12.93	77.632	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.315	2026-10-17 09:49:07.315	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
53e9612a-38f2-406f-badf-104613ba3226	4 BHK STUDIO APARTMENT in HSR Layout	4-bhk-studio-apartment-hsr-layout-3	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	RENT	STUDIO_APARTMENT	25500.00	25500.00	76500.00	2600.00	\N	f	4	4	5	2	6	770	900	1110	\N	SQFT	\N	\N	\N	UNDER_CONSTRUCTION	\N	EAST	UNFURNISHED	1	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	318ed312-ed90-484f-b638-33df3c8f087a	No. 42, HSR Layout Main Road, Bengaluru	\N	560013	12.935	77.638	\N	f	f	f	ACTIVE	\N	0	a2c93bb2-d2de-45be-9641-197372657fd6	2026-10-17 09:49:07.319	2026-10-17 09:49:07.319	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
91f12b03-cc80-4162-a664-593c0c078ce4	1 BHK PENTHOUSE in Electronic City	1-bhk-penthouse-electronic-city-4	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	SALE	PENTHOUSE	8100000.00	\N	\N	2800.00	\N	f	1	1	1	1	3	860	1000	1230	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	SEMI_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	89d8c868-4a3b-4680-821f-b52450c7a339	No. 56, Electronic City Main Road, Bengaluru	\N	560014	12.94	77.644	\N	f	t	f	ACTIVE	\N	0	c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	2026-10-17 09:49:07.323	2026-10-17 09:49:07.323	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
33ca08aa-4a9a-4eb5-81e5-b098381cd4e6	2 BHK BUILDER FLOOR in Hebbal	2-bhk-builder-floor-hebbal-5	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	LEASE	BUILDER_FLOOR	32500.00	32500.00	97500.00	3000.00	\N	f	2	2	3	2	4	950	1100	1350	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	FULLY_FURNISHED	1	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	2143d0ed-d62f-4005-93ce-91870401df87	No. 70, Hebbal Main Road, Bengaluru	\N	560015	12.945	77.65	\N	f	f	t	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.331	2026-10-17 09:49:07.331	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
57e1959b-faf4-4d7c-92ee-301b360f27be	3 BHK PG in Yelahanka	3-bhk-pg-yelahanka-6	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	RENT	PG	36000.00	36000.00	108000.00	3200.00	\N	f	3	3	3	1	5	1040	1200	1470	\N	SQFT	\N	\N	\N	UNDER_CONSTRUCTION	\N	EAST	UNFURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	8ca5407c-7f46-4316-89c2-85634a8d2330	No. 84, Yelahanka Main Road, Bengaluru	\N	560016	12.95	77.656	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.336	2026-10-17 09:49:07.336	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	4 BHK CO LIVING in Jayanagar	4-bhk-co-living-jayanagar-7	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	SALE	CO_LIVING	10800000.00	\N	\N	3400.00	\N	f	4	4	5	2	6	1130	1300	1590	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	2a7a64a4-9ea1-45c8-b4a8-380280298ba9	No. 98, Jayanagar Main Road, Bengaluru	\N	560017	12.955	77.662	\N	f	f	f	ACTIVE	\N	0	a2c93bb2-d2de-45be-9641-197372657fd6	2026-10-17 09:49:07.34	2026-10-17 09:49:07.34	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
2dee3cf6-e277-42a7-bd0a-26251085c2f8	Luxurious 3 BHK Villa in Sarjapur Road	luxurious-3-bhk-villa-sarjapur-road-bengaluru	Premium independent 3 BHK villa in a luxury gated community. Private garden, modular kitchen with chimney, spacious bedrooms with attached bathrooms, and wooden flooring in the master suite.	SALE	VILLA	18000000.00	\N	\N	\N	\N	f	3	3	4	2	6	2100	2400	2800	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTHEAST	SEMI_FURNISHED	2	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	9010105b-d100-49d4-9bd4-cac1f617915c	Villa 42, Sobha Royal Pavilion, Sarjapur Road	\N	560035	12.9102	77.6892	PRM/KA/RERA/1251/446/PR/180601/001948	t	t	t	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.284	2026-10-17 19:06:06.065	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
1ba734e6-4b01-4222-91e1-d2500e592b96	OFFICE SPACE in JP Nagar	office-space-jp-nagar-8	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	LEASE	OFFICE_SPACE	43000.00	43000.00	129000.00	3600.00	\N	f	\N	0	2	0	5	1220	1400	1710	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	a0f71cce-b2c6-4e82-84c7-425caa3025cb	No. 112, JP Nagar Main Road, Bengaluru	\N	560018	12.96	77.668	\N	f	t	f	ACTIVE	\N	0	c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	2026-10-17 09:49:07.347	2026-10-17 09:49:07.347	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
35400c09-bb22-4a91-9d8c-d8ab2b1de6ee	2 BHK APARTMENT in BTM Layout	2-bhk-apartment-btm-layout-9	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	RENT	APARTMENT	46500.00	46500.00	139500.00	3800.00	\N	f	2	2	3	2	4	1310	1500	1830	\N	SQFT	\N	\N	\N	UNDER_CONSTRUCTION	\N	EAST	UNFURNISHED	1	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	d358060a-8442-4d01-8408-10c4e6f4dc5a	No. 126, BTM Layout Main Road, Bengaluru	\N	560019	12.965	77.674	\N	f	f	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.352	2026-10-17 09:49:07.352	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
f69cb9bd-ee8f-4788-91cd-5c1d032da04f	3 BHK INDEPENDENT HOUSE in Marathahalli	3-bhk-independent-house-marathahalli-10	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	13500000.00	\N	\N	4000.00	\N	f	3	3	3	1	5	1400	1600	1950	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	SEMI_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	e735f7c5-8719-48ed-824f-a530dac7d9bc	No. 140, Marathahalli Main Road, Bengaluru	\N	560020	12.97	77.68	\N	f	t	t	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.356	2026-10-17 09:49:07.356	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
4d3dff12-829a-4192-ae57-486089d44833	4 BHK VILLA in Sarjapur Road	4-bhk-villa-sarjapur-road-11	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	53500.00	53500.00	160500.00	4200.00	\N	f	4	4	5	2	6	1490	1700	2070	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	FULLY_FURNISHED	1	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	9010105b-d100-49d4-9bd4-cac1f617915c	No. 154, Sarjapur Road Main Road, Bengaluru	\N	560021	12.975	77.686	\N	f	f	f	ACTIVE	\N	0	a2c93bb2-d2de-45be-9641-197372657fd6	2026-10-17 09:49:07.36	2026-10-17 09:49:07.36	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
975d7681-2241-40a3-9646-5c6b9dfb33d7	1 BHK STUDIO APARTMENT in Bellandur	1-bhk-studio-apartment-bellandur-12	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	RENT	STUDIO_APARTMENT	57000.00	57000.00	171000.00	4400.00	\N	f	1	1	1	1	3	1580	1800	2190	\N	SQFT	\N	\N	\N	UNDER_CONSTRUCTION	\N	EAST	UNFURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	c156cc2a-bc42-48c4-a121-366e5d077349	No. 168, Bellandur Main Road, Bengaluru	\N	560022	12.98	77.69200000000001	\N	f	t	f	ACTIVE	\N	0	c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	2026-10-17 09:49:07.367	2026-10-17 09:49:07.367	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
01cc4302-c375-4825-8846-ec5a7e0d0bdd	2 BHK PENTHOUSE in Banashankari	2-bhk-penthouse-banashankari-13	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	SALE	PENTHOUSE	16200000.00	\N	\N	4600.00	\N	f	2	2	3	2	4	1670	1900	2310	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	2438eb28-65ea-4818-8d0d-0c29c1d55c34	No. 182, Banashankari Main Road, Bengaluru	\N	560023	12.985	77.69800000000001	\N	f	f	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.37	2026-10-17 09:49:07.37	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
c3a44b6f-84d5-4faf-b011-58bd8effce4f	3 BHK BUILDER FLOOR in Kengeri	3-bhk-builder-floor-kengeri-14	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	LEASE	BUILDER_FLOOR	64000.00	64000.00	192000.00	4800.00	\N	f	3	3	3	1	5	1760	2000	2430	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	45d6038f-f22b-4ec7-90da-6c4511070cc3	No. 196, Kengeri Main Road, Bengaluru	\N	560024	12.99	77.70400000000001	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.375	2026-10-17 09:49:07.375	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
36d5c710-676c-477a-96d1-75a9203cea78	4 BHK PG in Mumbai Central	4-bhk-pg-mumbai-central-15	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	RENT	PG	67500.00	67500.00	202500.00	5000.00	\N	f	4	4	5	2	6	1850	2100	2550	\N	SQFT	\N	\N	\N	UNDER_CONSTRUCTION	\N	EAST	UNFURNISHED	1	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	9c2a5865-b995-4dff-812e-c9b52983e3a9	No. 210, Mumbai Central Main Road, Bengaluru	\N	560025	12.995	77.71000000000001	\N	f	f	t	ACTIVE	\N	0	a2c93bb2-d2de-45be-9641-197372657fd6	2026-10-17 09:49:07.383	2026-10-17 09:49:07.383	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
893514f9-cade-46c9-9cc8-7eddab2edc6f	1 BHK CO LIVING in Mumbai South	1-bhk-co-living-mumbai-south-16	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	SALE	CO_LIVING	18900000.00	\N	\N	5200.00	\N	f	1	1	1	1	3	1940	2200	2670	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	SEMI_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	d0a20363-a1ae-48bd-b3e0-904480899fe0	No. 224, Mumbai South Main Road, Bengaluru	\N	560026	13	77.71600000000001	\N	f	t	f	ACTIVE	\N	0	c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	2026-10-17 09:49:07.387	2026-10-17 09:49:07.387	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
856bc9ff-cd35-4c5c-a5bc-1a37fd29b3ed	OFFICE SPACE in Delhi Central	office-space-delhi-central-17	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	LEASE	OFFICE_SPACE	74500.00	74500.00	223500.00	5400.00	\N	f	\N	0	2	0	5	2030	2300	2790	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	FULLY_FURNISHED	1	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	44545a1e-80ce-463e-9068-7e402d4ad7fa	No. 238, Delhi Central Main Road, Bengaluru	\N	560027	13.005	77.72200000000001	\N	f	f	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.391	2026-10-17 09:49:07.391	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
8905f724-5a30-46f2-a619-ec191f18808e	3 BHK APARTMENT in Delhi South	3-bhk-apartment-delhi-south-18	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	RENT	APARTMENT	78000.00	78000.00	234000.00	5600.00	\N	f	3	3	3	1	5	2120	2400	2910	\N	SQFT	\N	\N	\N	UNDER_CONSTRUCTION	\N	EAST	UNFURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	aa1d1ff5-1380-4933-92c2-355091d81cb1	No. 252, Delhi South Main Road, Bengaluru	\N	560028	13.01	77.72800000000001	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.398	2026-10-17 09:49:07.398	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
79836a59-4ee9-47d5-846f-1742fb05aee6	4 BHK INDEPENDENT HOUSE in Hyderabad Central	4-bhk-independent-house-hyderabad-central-19	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	21600000.00	\N	\N	5800.00	\N	f	4	4	5	2	6	2210	2500	3030	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	afb70791-50a7-49f0-822e-9c73586a8a06	No. 266, Hyderabad Central Main Road, Bengaluru	\N	560029	13.015	77.73400000000001	\N	f	f	f	ACTIVE	\N	0	a2c93bb2-d2de-45be-9641-197372657fd6	2026-10-17 09:49:07.402	2026-10-17 09:49:07.402	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
25b10d8f-a473-4108-b4a3-c5f9a35eb0a1	1 BHK VILLA in Hyderabad South	1-bhk-villa-hyderabad-south-20	A prime real estate option offering convenient access to local conveniences, highly suitable for modern urban lifestyles. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	85000.00	85000.00	255000.00	6000.00	\N	f	1	1	1	1	3	2300	2600	3150	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	91bd3920-8e2b-4667-8c7a-326df3223675	No. 280, Hyderabad South Main Road, Bengaluru	\N	560030	13.02	77.74000000000001	\N	f	t	t	ACTIVE	\N	0	c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	2026-10-17 09:49:07.406	2026-10-17 09:49:07.406	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
0abf321d-7e89-4d9a-ad54-4145a28b69e2	2 BHK INDEPENDENT HOUSE in Mumbai Central	2-bhk-independent-house-mumbai-central-mumbai-1-1792230547268	A prime real estate option offering convenient access to local conveniences in Mumbai. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	6000000.00	\N	\N	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Mumbai	23390335-1e2d-472a-a647-45d22e535db8	9c2a5865-b995-4dff-812e-c9b52983e3a9	No. 10, Mumbai Central Main Road, Mumbai	\N	700001	19.086	72.88770000000001	\N	f	t	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.411	2026-10-17 09:49:07.411	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
250f3a0d-3ca9-416c-bd27-88a6969a2094	2 BHK VILLA in Mumbai South	2-bhk-villa-mumbai-south-mumbai-2-1792230547268	A prime real estate option offering convenient access to local conveniences in Mumbai. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	30000.00	30000.00	90000.00	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Mumbai	23390335-1e2d-472a-a647-45d22e535db8	d0a20363-a1ae-48bd-b3e0-904480899fe0	No. 20, Mumbai South Main Road, Mumbai	\N	700002	19.096	72.8977	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.417	2026-10-17 09:49:07.417	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
0eb2de4f-7f59-45cd-b826-98587d328ed3	2 BHK INDEPENDENT HOUSE in Delhi Central	2-bhk-independent-house-delhi-central-delhi-1-1792230547268	A prime real estate option offering convenient access to local conveniences in Delhi. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	6000000.00	\N	\N	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Delhi	4a1dcaca-f3d4-46da-8e4f-0e20584ed40e	44545a1e-80ce-463e-9068-7e402d4ad7fa	No. 10, Delhi Central Main Road, Delhi	\N	600001	28.6239	77.21900000000001	\N	f	t	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.421	2026-10-17 09:49:07.421	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f	2 BHK VILLA in Delhi South	2-bhk-villa-delhi-south-delhi-2-1792230547268	A prime real estate option offering convenient access to local conveniences in Delhi. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	30000.00	30000.00	90000.00	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Delhi	4a1dcaca-f3d4-46da-8e4f-0e20584ed40e	aa1d1ff5-1380-4933-92c2-355091d81cb1	No. 20, Delhi South Main Road, Delhi	\N	600002	28.6339	77.229	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.425	2026-10-17 09:49:07.425	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	2 BHK INDEPENDENT HOUSE in Hyderabad Central	2-bhk-independent-house-hyderabad-central-hyderabad-1-1792230547268	A prime real estate option offering convenient access to local conveniences in Hyderabad. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	6000000.00	\N	\N	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Hyderabad	161d2278-d887-497f-bf02-9d6b8522d455	afb70791-50a7-49f0-822e-9c73586a8a06	No. 10, Hyderabad Central Main Road, Hyderabad	\N	100001	17.395	78.4967	\N	f	t	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.432	2026-10-17 09:49:07.432	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
a1e80a20-cbbb-4372-8f8f-e49dea3ab032	2 BHK VILLA in Hyderabad South	2-bhk-villa-hyderabad-south-hyderabad-2-1792230547268	A prime real estate option offering convenient access to local conveniences in Hyderabad. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	30000.00	30000.00	90000.00	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Hyderabad	161d2278-d887-497f-bf02-9d6b8522d455	91bd3920-8e2b-4667-8c7a-326df3223675	No. 20, Hyderabad South Main Road, Hyderabad	\N	100002	17.405	78.5067	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.436	2026-10-17 09:49:07.436	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
634ce05d-fbcf-4ba2-808c-6de5fac46614	2 BHK INDEPENDENT HOUSE in Chennai Central	2-bhk-independent-house-chennai-central-chennai-1-1792230547268	A prime real estate option offering convenient access to local conveniences in Chennai. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	6000000.00	\N	\N	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Chennai	fd991073-4719-40ce-bb08-5fe87ce4b7e5	e3e8aaac-f915-428b-b23f-75ab28c05318	No. 10, Chennai Central Main Road, Chennai	\N	800001	13.0927	80.28070000000001	\N	f	t	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.44	2026-10-17 09:49:07.44	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
c851eed2-8b95-477f-8cdc-0894cd6697c9	2 BHK VILLA in Chennai South	2-bhk-villa-chennai-south-chennai-2-1792230547268	A prime real estate option offering convenient access to local conveniences in Chennai. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	30000.00	30000.00	90000.00	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Chennai	fd991073-4719-40ce-bb08-5fe87ce4b7e5	6a0757e7-9ded-4ffe-ba74-4047e4f537d5	No. 20, Chennai South Main Road, Chennai	\N	800002	13.1027	80.2907	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.446	2026-10-17 09:49:07.446	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
5ffe02e0-aec8-4ff0-bc82-e32629a415ab	2 BHK INDEPENDENT HOUSE in Pune Central	2-bhk-independent-house-pune-central-pune-1-1792230547268	A prime real estate option offering convenient access to local conveniences in Pune. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	6000000.00	\N	\N	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Pune	c331e0db-9669-4d70-b988-84d3624289b4	86b45432-f6e4-494e-9e19-f9495f2cc3b6	No. 10, Pune Central Main Road, Pune	\N	500001	18.5304	73.86670000000001	\N	f	t	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.451	2026-10-17 09:49:07.451	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
4f37c471-67f8-4638-a2c5-4698b4537e67	2 BHK VILLA in Pune South	2-bhk-villa-pune-south-pune-2-1792230547268	A prime real estate option offering convenient access to local conveniences in Pune. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	30000.00	30000.00	90000.00	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Pune	c331e0db-9669-4d70-b988-84d3624289b4	a9694c99-d021-432d-a82d-bd9f39ec1abf	No. 20, Pune South Main Road, Pune	\N	500002	18.5404	73.8767	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.455	2026-10-17 09:49:07.455	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
8b1e25ce-31da-414f-b403-2b17c98812f7	2 BHK INDEPENDENT HOUSE in Kolkata Central	2-bhk-independent-house-kolkata-central-kolkata-1-1792230547268	A prime real estate option offering convenient access to local conveniences in Kolkata. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	6000000.00	\N	\N	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Kolkata	28178754-1074-4591-95ca-3adbe0abba10	8f13d5f2-b6c3-49a2-bc25-8c606d8b21fb	No. 10, Kolkata Central Main Road, Kolkata	\N	800001	22.5826	88.3739	\N	f	t	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.459	2026-10-17 09:49:07.459	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
28c2a934-59ec-4b4b-b5ac-267347915858	2 BHK VILLA in Kolkata South	2-bhk-villa-kolkata-south-kolkata-2-1792230547268	A prime real estate option offering convenient access to local conveniences in Kolkata. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	30000.00	30000.00	90000.00	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Kolkata	28178754-1074-4591-95ca-3adbe0abba10	b304fbb7-09e1-4469-be28-076ba7c3c81f	No. 20, Kolkata South Main Road, Kolkata	\N	800002	22.5926	88.3839	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.466	2026-10-17 09:49:07.466	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	2 BHK INDEPENDENT HOUSE in Ahmedabad Central	2-bhk-independent-house-ahmedabad-central-ahmedabad-1-1792230547268	A prime real estate option offering convenient access to local conveniences in Ahmedabad. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	6000000.00	\N	\N	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Ahmedabad	45228df8-2091-46d3-8528-5774decc14b7	c2217346-8a21-44f2-b327-1e165dc48571	No. 10, Ahmedabad Central Main Road, Ahmedabad	\N	100001	23.0325	72.5814	\N	f	t	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.47	2026-10-17 09:49:07.47	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
410b9433-2b8f-48b8-b25b-6261b6430ef5	2 BHK VILLA in Ahmedabad South	2-bhk-villa-ahmedabad-south-ahmedabad-2-1792230547268	A prime real estate option offering convenient access to local conveniences in Ahmedabad. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	30000.00	30000.00	90000.00	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Ahmedabad	45228df8-2091-46d3-8528-5774decc14b7	e8039f64-a527-4739-86ae-aadbdfac84d5	No. 20, Ahmedabad South Main Road, Ahmedabad	\N	100002	23.0425	72.5914	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.474	2026-10-17 09:49:07.474	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
52f135bf-088a-47d2-a338-97acfdd583b4	2 BHK INDEPENDENT HOUSE in Gurugram Central	2-bhk-independent-house-gurugram-central-gurugram-1-1792230547268	A prime real estate option offering convenient access to local conveniences in Gurugram. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	6000000.00	\N	\N	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Gurugram	1aecf6e2-0020-44b5-8ac6-afbb8e082fca	fc2bfd1a-95c5-4f8e-8f83-a97d1f60a9bf	No. 10, Gurugram Central Main Road, Gurugram	\N	900001	28.4695	77.0366	\N	f	t	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.481	2026-10-17 09:49:07.481	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
7984b8d8-66f9-419c-9e6c-d8f47cc3866a	2 BHK VILLA in Gurugram South	2-bhk-villa-gurugram-south-gurugram-2-1792230547268	A prime real estate option offering convenient access to local conveniences in Gurugram. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	30000.00	30000.00	90000.00	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Gurugram	1aecf6e2-0020-44b5-8ac6-afbb8e082fca	ec113e2a-870b-4428-bc33-ee8d69f7783a	No. 20, Gurugram South Main Road, Gurugram	\N	900002	28.4795	77.0466	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.486	2026-10-17 09:49:07.486	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
19a21c4c-444b-46ed-8b89-f50ae80fd2fe	2 BHK INDEPENDENT HOUSE in Noida Central	2-bhk-independent-house-noida-central-noida-1-1792230547268	A prime real estate option offering convenient access to local conveniences in Noida. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	6000000.00	\N	\N	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Noida	630a6e73-5220-4b09-9035-2dc86f97a3f6	3c627cfe-2321-442d-8400-ce376a085675	No. 10, Noida Central Main Road, Noida	\N	600001	28.5455	77.40100000000001	\N	f	t	f	ACTIVE	\N	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.489	2026-10-17 09:49:07.489	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
794b4a96-9b68-4b28-8158-d4370637c5ba	2 BHK VILLA in Noida South	2-bhk-villa-noida-south-noida-2-1792230547268	A prime real estate option offering convenient access to local conveniences in Noida. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	30000.00	30000.00	90000.00	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Noida	630a6e73-5220-4b09-9035-2dc86f97a3f6	b6184d67-f160-4b45-8713-46c22604475a	No. 20, Noida South Main Road, Noida	\N	600002	28.5555	77.411	\N	f	t	f	ACTIVE	\N	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.494	2026-10-17 09:49:07.494	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
cca575a4-5d04-4862-91b9-62f74609f4be	2 BHK VILLA in Kochi South	2-bhk-villa-kochi-south-kochi-2-1792230547268	A prime real estate option offering convenient access to local conveniences in Kochi. Premium amenities, complete ventilation, and solid structure.	LEASE	VILLA	30000.00	30000.00	90000.00	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Kochi	39992303-d3f7-4dfb-a06e-3f6b055427ff	67c0d0fd-0e7b-4b97-abc4-fdb487417590	No. 20, Kochi South Main Road, Kochi	\N	600002	9.9512	76.2873	\N	f	t	f	ARCHIVED	Deleted by Administrator	0	dd0d980f-37af-4da8-be35-f9a99adc3ebd	2026-10-17 09:49:07.505	2026-10-17 18:09:56.923	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
14e03b06-ef7f-4985-9fcf-e45be502de4d	2 BHK INDEPENDENT HOUSE in Kochi Central	2-bhk-independent-house-kochi-central-kochi-1-1792230547268	A prime real estate option offering convenient access to local conveniences in Kochi. Premium amenities, complete ventilation, and solid structure.	SALE	INDEPENDENT_HOUSE	6000000.00	\N	\N	2500.00	\N	f	2	2	2	1	4	800	1000	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	NORTH	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Kochi	39992303-d3f7-4dfb-a06e-3f6b055427ff	fcb91ebc-13e6-4ae6-bd39-a3e8b135b366	No. 10, Kochi Central Main Road, Kochi	\N	600001	9.9412	76.27730000000001	\N	f	t	f	ARCHIVED	Deleted by Administrator	0	99031beb-8bc4-4635-ba71-89377d8a8023	2026-10-17 09:49:07.5	2026-10-17 18:10:13.358	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	Elegant 2 BHK Apartment in Whitefield	elegant-2-bhk-apartment-whitefield-bengaluru	Updated luxury description with verified amenities and premium finishes.	RENT	APARTMENT	32000.00	32000.00	150000.00	3500.00	\N	f	2	2	2	1	4	950	1100	1250	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	SEMI_FURNISHED	1	0	FREEHOLD	ANY	India	Karnataka	717e611e-29d8-4fc2-8516-7a564cc4f266	88918705-03a0-4ec6-aa82-518b2164fb15	Flat 304, Prestige Shantiniketan, Whitefield Main Road	Near ITPB	560066	12.9845	77.7374	PRM/KA/RERA/1251/446/PR/171015/000210	t	t	t	SUSPENDED	Suspended by Administrator	0	c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	2026-10-17 09:49:07.27	2026-10-17 18:55:53.869	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N
765b0a74-f99c-48bd-99af-5fa08bc4e54c	3 BHK Apartment Flat for Sale in Indiranagar, Bangalore	3-bhk-apartment-flat-for-sale-in-indiranagar-bangalore-bangalore-si8ru	3 BHK Apartment Flat for Sale in Indiranagar, Bangalore. Contact: 9887766554. Owner Type: Single. Verified through RE-Services Selling workflow.	SALE	APARTMENT	16500000.00	\N	\N	\N	\N	f	3	\N	\N	\N	\N	1350	1550	1800	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	90c1f207-ab39-404a-b0df-7043de549b6a	d34e8718-e794-43a2-9749-7801ff00a798	Indiranagar, Bangalore	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	\N	2026-10-20 06:28:38.868	2026-10-20 06:28:38.868	\N	\N	\N	\N	\N	\N	\N	House	\N	houseowner@example.com	9887766554	INR	\N	\N	Arun Kumar	\N	\N	t	\N	\N	Single	\N	\N	\N	\N	Apartment Flat	\N
7752bd3e-eafe-41cc-83bc-16409f8053d4	Industrial Building for Sale in Chakan MIDC, Pune	industrial-building-for-sale-in-chakan-midc-pune-pune-39cou	Industrial Building for Sale in Chakan MIDC, Pune. Contact: 9123456780. Owner Type: Family. Verified through RE-Services Selling workflow.	SALE	INDUSTRIAL_BUILDING	45000000.00	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	0	\N	\N	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	UNFURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	c331e0db-9669-4d70-b988-84d3624289b4	6bbfe059-78b7-45f9-9952-88360e9e8fcc	Chakan MIDC, Pune	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	\N	2026-10-20 06:28:38.919	2026-10-20 06:28:38.919	\N	\N	\N	\N	\N	\N	\N	Industrial	\N	industrial@example.com	9123456780	INR	\N	\N	Vikram Mehta	\N	Chakan Phase 2	t	\N	\N	Family	\N	\N	\N	100x120 ft	Industrial Building	\N
aa330a59-3794-49ed-b8d0-be06bfa8d4d7	3 BHK Apartment Flat for Sale in Indiranagar, Bangalore	3-bhk-apartment-flat-for-sale-in-indiranagar-bangalore-bangalore-9mcpo	3 BHK Apartment Flat for Sale in Indiranagar, Bangalore. Contact: 9887766554. Owner Type: Single. Verified through RE-Services Selling workflow.	SALE	APARTMENT	16500000.00	\N	\N	\N	\N	f	3	\N	\N	\N	\N	1350	1550	1800	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	90c1f207-ab39-404a-b0df-7043de549b6a	d34e8718-e794-43a2-9749-7801ff00a798	Indiranagar, Bangalore	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	\N	2026-10-20 06:29:06.171	2026-10-20 06:29:06.171	\N	\N	\N	\N	\N	\N	\N	House	\N	houseowner@example.com	9887766554	INR	\N	\N	Arun Kumar	\N	\N	t	\N	\N	Single	\N	\N	\N	\N	Apartment Flat	\N
e434c4a9-3986-4c2e-8806-a5e5c324e8e2	Industrial Building for Sale in Chakan MIDC, Pune	industrial-building-for-sale-in-chakan-midc-pune-pune-uxl19	Industrial Building for Sale in Chakan MIDC, Pune. Contact: 9123456780. Owner Type: Family. Verified through RE-Services Selling workflow.	SALE	INDUSTRIAL_BUILDING	45000000.00	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	0	\N	\N	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	UNFURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	c331e0db-9669-4d70-b988-84d3624289b4	6bbfe059-78b7-45f9-9952-88360e9e8fcc	Chakan MIDC, Pune	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	\N	2026-10-20 06:29:06.203	2026-10-20 06:29:06.203	\N	\N	\N	\N	\N	\N	\N	Industrial	\N	industrial@example.com	9123456780	INR	\N	\N	Vikram Mehta	\N	Chakan Phase 2	t	\N	\N	Family	\N	\N	\N	100x120 ft	Industrial Building	\N
2d6987a8-c57d-49a6-941c-ae56c0f2f944	3 BHK Apartment Flat for Sale in Indiranagar, Bangalore	3-bhk-apartment-flat-for-sale-in-indiranagar-bangalore-bangalore-b95ue	3 BHK Apartment Flat for Sale in Indiranagar, Bangalore. Contact: 9887766554. Owner Type: Single. Verified through RE-Services Selling workflow.	SALE	APARTMENT	16500000.00	\N	\N	\N	\N	f	3	\N	\N	\N	\N	1350	1550	1800	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	90c1f207-ab39-404a-b0df-7043de549b6a	d34e8718-e794-43a2-9749-7801ff00a798	Indiranagar, Bangalore	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	\N	2026-10-20 06:29:14.571	2026-10-20 06:29:14.571	\N	\N	\N	\N	\N	\N	\N	House	\N	houseowner@example.com	9887766554	INR	\N	\N	Arun Kumar	\N	\N	t	\N	\N	Single	\N	\N	\N	\N	Apartment Flat	\N
23eab6b9-e40f-40d3-b7a9-198d8f31726b	Industrial Building for Sale in Chakan MIDC, Pune	industrial-building-for-sale-in-chakan-midc-pune-pune-qd1e9	Industrial Building for Sale in Chakan MIDC, Pune. Contact: 9123456780. Owner Type: Family. Verified through RE-Services Selling workflow.	SALE	INDUSTRIAL_BUILDING	45000000.00	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	0	\N	\N	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	UNFURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	c331e0db-9669-4d70-b988-84d3624289b4	6bbfe059-78b7-45f9-9952-88360e9e8fcc	Chakan MIDC, Pune	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	\N	2026-10-20 06:29:14.609	2026-10-20 06:29:14.609	\N	\N	\N	\N	\N	\N	\N	Industrial	\N	industrial@example.com	9123456780	INR	\N	\N	Vikram Mehta	\N	Chakan Phase 2	t	\N	\N	Family	\N	\N	\N	100x120 ft	Industrial Building	\N
8e7e6d94-5fb4-4fc4-9825-f8b9ad8dc9ca	Industrial Building for Sale in Chakan MIDC, Pune	industrial-building-for-sale-in-chakan-midc-pune-pune-wndqq	Industrial Building for Sale in Chakan MIDC, Pune. Contact: 9123456780. Owner Type: Family. Verified through RE-Services Selling workflow.	SALE	INDUSTRIAL_BUILDING	45000000.00	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	0	\N	\N	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	UNFURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	c331e0db-9669-4d70-b988-84d3624289b4	6bbfe059-78b7-45f9-9952-88360e9e8fcc	Chakan MIDC, Pune	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	\N	2026-10-20 06:29:31.629	2026-10-20 06:29:31.629	\N	\N	\N	\N	\N	\N	\N	Industrial	\N	industrial@example.com	9123456780	INR	\N	\N	Vikram Mehta	\N	Chakan Phase 2	t	\N	\N	Family	\N	\N	\N	100x120 ft	Industrial Building	\N
e97516a6-17a6-44f9-be56-0f5fe66dded9	3 BHK Apartment Flat for Sale in Indiranagar, Bangalore	3-bhk-apartment-flat-for-sale-in-indiranagar-bangalore-bangalore-hmuti	3 BHK Apartment Flat for Sale in Indiranagar, Bangalore. Contact: 9887766554. Owner Type: Single. Verified through RE-Services Selling workflow.	SALE	APARTMENT	16500000.00	\N	\N	\N	\N	f	3	\N	\N	\N	\N	1350	1550	1800	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	90c1f207-ab39-404a-b0df-7043de549b6a	d34e8718-e794-43a2-9749-7801ff00a798	Indiranagar, Bangalore	\N	560001	\N	\N	\N	f	t	f	ACTIVE	\N	0	\N	2026-10-20 06:29:31.598	2026-10-20 06:29:31.946	\N	\N	\N	\N	\N	2026-10-20 06:29:31.903	876cba10-abb8-4741-bfb8-0290d86579e6	House	\N	houseowner@example.com	9887766554	INR	\N	\N	Arun Kumar	\N	\N	t	\N	\N	Single	\N	2026-10-20 06:29:31.944	\N	\N	Apartment Flat	\N
e236e331-87f3-4188-8a68-c8f2ac23dd96	Industrial Building for Sale in Chakan MIDC, Pune	industrial-building-for-sale-in-chakan-midc-pune-pune-c3mwd	Industrial Building for Sale in Chakan MIDC, Pune. Contact: 9123456780. Owner Type: Family. Verified through RE-Services Selling workflow.	SALE	INDUSTRIAL_BUILDING	45000000.00	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	0	\N	\N	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	UNFURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	c331e0db-9669-4d70-b988-84d3624289b4	6bbfe059-78b7-45f9-9952-88360e9e8fcc	Chakan MIDC, Pune	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	\N	2026-10-20 06:30:16.175	2026-10-20 06:30:16.175	\N	\N	\N	\N	\N	\N	\N	Industrial	\N	industrial@example.com	9123456780	INR	\N	\N	Vikram Mehta	\N	Chakan Phase 2	t	\N	\N	Family	Company relocating operations to Gujarat SEZ; strictly confidential financial distress	\N	\N	100x120 ft	Industrial Building	\N
e7df1086-0bfe-4022-9b10-f573af9bd210	3 BHK Apartment Flat for Sale in Indiranagar, Bangalore	3-bhk-apartment-flat-for-sale-in-indiranagar-bangalore-bangalore-bylzs	3 BHK Apartment Flat for Sale in Indiranagar, Bangalore. Contact: 9887766554. Owner Type: Single. Verified through RE-Services Selling workflow.	SALE	APARTMENT	16500000.00	\N	\N	\N	\N	f	3	\N	\N	\N	\N	1350	1550	1800	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	90c1f207-ab39-404a-b0df-7043de549b6a	d34e8718-e794-43a2-9749-7801ff00a798	Indiranagar, Bangalore	\N	560001	\N	\N	\N	f	t	f	ACTIVE	\N	0	\N	2026-10-20 06:30:16.136	2026-10-20 06:30:16.525	\N	\N	\N	\N	\N	2026-10-20 06:30:16.496	876cba10-abb8-4741-bfb8-0290d86579e6	House	\N	houseowner@example.com	9887766554	INR	\N	\N	Arun Kumar	\N	\N	t	\N	\N	Single	\N	2026-10-20 06:30:16.522	\N	\N	Apartment Flat	\N
dfcc6e20-a52b-4a0a-b6ac-da639972cb84	3 BHK Villa for Sale in Sadashivanagar, Bangalore	3-bhk-villa-for-sale-in-sadashivanagar-bangalore-bangalore-zhlbv	3 BHK Villa for Sale in Sadashivanagar, Bangalore. Contact: 9988776655. Owner Type: Builder. Verified through RE-Services Selling workflow.	SALE	VILLA	850000000.00	\N	\N	\N	\N	f	3	\N	\N	\N	\N	7000	8500	10000	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	90c1f207-ab39-404a-b0df-7043de549b6a	e5b7184f-8d3c-4322-8195-a0bd00848fbe	Sadashivanagar, Bangalore	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	\N	2026-10-20 06:49:07.505	2026-10-20 06:49:07.505	\N	\N	\N	\N	\N	\N	\N	House	\N	\N	9988776655	INR	\N	\N	Prestige Estates	\N	\N	t	\N	\N	Builder	\N	\N	\N	\N	Villa	85000.00
a639277f-309b-461e-88a5-3ba92c42b4a0	Plots for Sale in Vijayanagar, Mysore	plots-for-sale-in-vijayanagar-mysore-mysore-581gl	Plots for Sale in Vijayanagar, Mysore. Contact: 9123456789. Owner Type: Single. Verified through RE-Services Selling workflow.	SALE	PLOT	12000000.00	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	0	\N	\N	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	EAST	UNFURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	03d2e076-01c6-4eb1-bb8c-d0ad4b38e92c	9eb5d17c-ae3a-46b2-a70d-7d5c5e5797f6	Vijayanagar, Mysore	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	\N	2026-10-20 06:49:07.573	2026-10-20 06:49:07.573	\N	\N	\N	\N	\N	\N	\N	Lands	\N	\N	9123456789	INR	\N	\N	Suresh Gowda	\N	\N	t	\N	\N	Single	\N	\N	East	40x60	Plots	5000.00
032d6f9b-4ee2-4f8c-bd20-d136ec6da79d	1 BHK Apartment Flat for Sale in Madni Colony, Hubli	1-bhk-apartment-flat-for-sale-in-madni-colony-hubli-hubli-4kvkp	1 BHK Apartment Flat for Sale in Madni Colony, Hubli. Contact: 9876543210. Owner Type: Builder. Verified through RE-Services Selling workflow.	SALE	APARTMENT	10000000.00	\N	\N	\N	\N	f	1	\N	\N	\N	\N	1000	1200	1350	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	a98df64d-5ec7-4449-a499-66e639691960	5bd523ad-5831-4c22-86d5-3ebec91479ed	Madni Colony, Hubli	\N	560001	\N	\N	\N	f	f	f	ACTIVE	\N	0	876cba10-abb8-4741-bfb8-0290d86579e6	2026-10-20 06:51:56.775	2026-10-20 06:53:01.306	\N	\N	\N	\N	\N	\N	\N	House	\N	admin@rentahouse.in	9876543210	INR	\N	\N	\N	\N	\N	f	\N	\N	Builder	\N	\N	\N	\N	Apartment Flat	7407.00
e5acd507-d489-4a7d-aec9-08d9cc169192	1 BHK Apartment Flat for Sale in madni colony, hublli	1-bhk-apartment-flat-for-sale-in-madni-colony-hublli-hublli-1p9di	1 BHK Apartment Flat for Sale in madni colony, hublli. Contact: 9876543210. Owner Type: Family. Verified through RE-Services Selling workflow.	SALE	APARTMENT	10000000.00	\N	\N	\N	\N	f	1	\N	\N	\N	\N	1000	1200	1350	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	SEMI_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	0f10f687-f849-45d3-9e54-550def4a323c	8601c524-e034-405f-bf0b-5881c33c57c8	madni colony, hublli	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	876cba10-abb8-4741-bfb8-0290d86579e6	2026-10-20 07:40:40.983	2026-10-20 07:40:40.983	\N	\N	\N	\N	\N	\N	\N	House	\N	admin@rentahouse.in	9876543210	INR	\N	\N	\N	\N	\N	f	\N	\N	Family	\N	\N	\N	\N	Apartment Flat	7407.00
737aa6fb-bef3-4bf4-bb50-e27f3444d630	1 BHK Independent House for Sale in Rajatgiri, Dharwad	1-bhk-independent-house-for-sale-in-rajatgiri-dharwad-dharwad-1h7ae	1 BHK Independent House for Sale in Rajatgiri, Dharwad. Contact: 9876543210. Owner Type: Family. Verified through RE-Services Selling workflow.	SALE	INDEPENDENT_HOUSE	1000000.00	\N	\N	\N	\N	f	1	\N	\N	\N	\N	1000	1100	1200	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	FULLY_FURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	d40c9f2e-6045-413f-840b-806c49c4a434	c279c19e-cd66-464b-aa05-d387e50ed81f	Rajatgiri, Dharwad	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	876cba10-abb8-4741-bfb8-0290d86579e6	2026-10-20 09:54:51.372	2026-10-20 09:54:51.372	\N	\N	\N	\N	\N	\N	\N	House	\N	admin@rentahouse.in	9876543210	INR	\N	\N	\N	\N	\N	f	\N	\N	Family	\N	\N	\N	\N	Independent House	833.00
e8635d00-20ba-402e-9b4c-d7f7d59b99b0	Apartment Flat available for Rent in madani colony, hubli	apartment-flat-available-for-rent-in-madani-colony-hubli-871704	Renting advertisement for Apartment Flat located in madani colony, hubli. Verified property listing.	RENT	APARTMENT	22.00	22.00	22.00	\N	\N	f	1	1	\N	\N	\N	800	\N	\N	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	SEMI_FURNISHED	0	0	FREEHOLD	FAMILY	India	Karnataka	a98df64d-5ec7-4449-a499-66e639691960	ad5120f8-36b1-45b1-8a71-833feed5fddc	madani colony, hubli	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	876cba10-abb8-4741-bfb8-0290d86579e6	2026-10-20 14:34:31.721	2026-10-20 14:34:31.721	\N	\N	\N	\N	\N	\N	\N	House	\N	admin@rentahouse.in	9876543210	INR	\N	\N	\N	\N	\N	f	\N	\N	Individual	\N	\N	\N	\N	Apartment Flat	\N
f294a65f-c25d-40f3-9b0b-53db89a4e756	PG / Sharing Apartment Flat (Per Person) in Rajatgiri, Dharwad	pg-sharing-apartment-flat-per-person-in-rajatgiri-dharwad-933058	PG / Sharing accommodation (Apartment Flat, Double Sharing, Per Person) in Rajatgiri, Dharwad. Verified co-living space.	RENT	APARTMENT	8000.00	8000.00	16000.00	\N	\N	f	2	2	\N	\N	\N	400	\N	\N	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	FULLY_FURNISHED	0	0	FREEHOLD	BACHELORS	India	Karnataka	d40c9f2e-6045-413f-840b-806c49c4a434	c279c19e-cd66-464b-aa05-d387e50ed81f	Rajatgiri, Dharwad	\N	560001	\N	\N	\N	f	f	f	PENDING_VERIFICATION	\N	0	\N	2026-10-20 15:58:53.068	2026-10-20 15:58:53.068	PG / Sharing	Per Person	\N	\N	\N	\N	\N	House	\N	\N	9876543210	INR	\N	\N	Anand Host	\N	\N	t	\N	\N	Double Sharing	\N	\N	\N	\N	Apartment Flat	\N
ed21435c-25c6-4250-b154-76fcbe87f8b2	2 BHK Rental Flat for Rent in Rajatgiri, Dharwad	rental-test-1792513767946	Standard 2 BHK rental apartment.	RENT	APARTMENT	8000.00	8000.00	\N	\N	\N	f	2	2	\N	\N	\N	500	\N	\N	\N	SQFT	\N	\N	\N	READY_TO_MOVE	\N	\N	UNFURNISHED	0	0	FREEHOLD	ANY	India	Karnataka	d40c9f2e-6045-413f-840b-806c49c4a434	c279c19e-cd66-464b-aa05-d387e50ed81f	Rajatgiri, Dharwad	\N	560001	\N	\N	\N	f	f	f	ACTIVE	\N	0	\N	2026-10-20 16:29:27.948	2026-10-20 16:29:27.948	Renting	\N	\N	\N	\N	\N	\N	House	\N	\N	9876500001	INR	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	Apartment Flat	\N
\.


--
-- Data for Name: PropertyAmenity; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."PropertyAmenity" ("propertyId", "amenityId") FROM stdin;
f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	9b8fe3b3-d05c-454d-a628-bfc0393569b9
f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	a1723f19-ff8e-4447-aebf-dde5adcbb39d
f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	963626b4-c1d8-4289-8703-d3e12a60b6e4
f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	b1653d01-37e4-462c-a065-07b61cf7fb8b
f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	712d150e-5bba-418a-b72b-6cd1fd2d1498
2dee3cf6-e277-42a7-bd0a-26251085c2f8	f1d249da-c6fe-4f54-8037-940d464979b0
2dee3cf6-e277-42a7-bd0a-26251085c2f8	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
2dee3cf6-e277-42a7-bd0a-26251085c2f8	06ab36da-262c-4def-9078-fcd958601ae1
2dee3cf6-e277-42a7-bd0a-26251085c2f8	963626b4-c1d8-4289-8703-d3e12a60b6e4
2dee3cf6-e277-42a7-bd0a-26251085c2f8	94a5abdb-7f20-4234-a9d7-23562cfe8395
2dee3cf6-e277-42a7-bd0a-26251085c2f8	d6c3b5cf-0956-447e-a901-a369fbc62c20
2dee3cf6-e277-42a7-bd0a-26251085c2f8	d9921776-4e81-47d3-8b35-7e8baeff6eed
2dee3cf6-e277-42a7-bd0a-26251085c2f8	0e606ca1-8fb9-4b11-9546-f2eae0600669
3d706643-c306-4137-8f3a-75821742e1e4	9b8fe3b3-d05c-454d-a628-bfc0393569b9
3d706643-c306-4137-8f3a-75821742e1e4	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
3d706643-c306-4137-8f3a-75821742e1e4	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
3d706643-c306-4137-8f3a-75821742e1e4	b1653d01-37e4-462c-a065-07b61cf7fb8b
3d706643-c306-4137-8f3a-75821742e1e4	5567e368-44f7-4cfe-980b-b82cd236c16f
3d706643-c306-4137-8f3a-75821742e1e4	712d150e-5bba-418a-b72b-6cd1fd2d1498
b181220c-ade8-4851-855a-9b4219b24e3b	a1723f19-ff8e-4447-aebf-dde5adcbb39d
b181220c-ade8-4851-855a-9b4219b24e3b	9b8fe3b3-d05c-454d-a628-bfc0393569b9
b181220c-ade8-4851-855a-9b4219b24e3b	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
b181220c-ade8-4851-855a-9b4219b24e3b	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
b181220c-ade8-4851-855a-9b4219b24e3b	b1653d01-37e4-462c-a065-07b61cf7fb8b
b181220c-ade8-4851-855a-9b4219b24e3b	5567e368-44f7-4cfe-980b-b82cd236c16f
b181220c-ade8-4851-855a-9b4219b24e3b	427785d7-b310-474f-b6e8-f21a824e3839
b181220c-ade8-4851-855a-9b4219b24e3b	712d150e-5bba-418a-b72b-6cd1fd2d1498
d3cda819-376c-44b2-9d5b-020469dca00b	9b8fe3b3-d05c-454d-a628-bfc0393569b9
d3cda819-376c-44b2-9d5b-020469dca00b	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
d3cda819-376c-44b2-9d5b-020469dca00b	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
d3cda819-376c-44b2-9d5b-020469dca00b	b1653d01-37e4-462c-a065-07b61cf7fb8b
d3cda819-376c-44b2-9d5b-020469dca00b	5567e368-44f7-4cfe-980b-b82cd236c16f
d3cda819-376c-44b2-9d5b-020469dca00b	712d150e-5bba-418a-b72b-6cd1fd2d1498
0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	9b8fe3b3-d05c-454d-a628-bfc0393569b9
0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	1138c5d3-b50a-48e0-87ae-9869887fb7c7
0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	712d150e-5bba-418a-b72b-6cd1fd2d1498
6e9f432a-c360-4ce6-9b47-a4d155d253e3	9b8fe3b3-d05c-454d-a628-bfc0393569b9
6e9f432a-c360-4ce6-9b47-a4d155d253e3	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
6e9f432a-c360-4ce6-9b47-a4d155d253e3	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
6e9f432a-c360-4ce6-9b47-a4d155d253e3	1138c5d3-b50a-48e0-87ae-9869887fb7c7
6e9f432a-c360-4ce6-9b47-a4d155d253e3	712d150e-5bba-418a-b72b-6cd1fd2d1498
53e9612a-38f2-406f-badf-104613ba3226	9b8fe3b3-d05c-454d-a628-bfc0393569b9
53e9612a-38f2-406f-badf-104613ba3226	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
53e9612a-38f2-406f-badf-104613ba3226	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
53e9612a-38f2-406f-badf-104613ba3226	1138c5d3-b50a-48e0-87ae-9869887fb7c7
53e9612a-38f2-406f-badf-104613ba3226	712d150e-5bba-418a-b72b-6cd1fd2d1498
91f12b03-cc80-4162-a664-593c0c078ce4	9b8fe3b3-d05c-454d-a628-bfc0393569b9
91f12b03-cc80-4162-a664-593c0c078ce4	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
91f12b03-cc80-4162-a664-593c0c078ce4	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
91f12b03-cc80-4162-a664-593c0c078ce4	1138c5d3-b50a-48e0-87ae-9869887fb7c7
91f12b03-cc80-4162-a664-593c0c078ce4	712d150e-5bba-418a-b72b-6cd1fd2d1498
33ca08aa-4a9a-4eb5-81e5-b098381cd4e6	9b8fe3b3-d05c-454d-a628-bfc0393569b9
33ca08aa-4a9a-4eb5-81e5-b098381cd4e6	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
33ca08aa-4a9a-4eb5-81e5-b098381cd4e6	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
33ca08aa-4a9a-4eb5-81e5-b098381cd4e6	1138c5d3-b50a-48e0-87ae-9869887fb7c7
33ca08aa-4a9a-4eb5-81e5-b098381cd4e6	712d150e-5bba-418a-b72b-6cd1fd2d1498
57e1959b-faf4-4d7c-92ee-301b360f27be	9b8fe3b3-d05c-454d-a628-bfc0393569b9
57e1959b-faf4-4d7c-92ee-301b360f27be	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
57e1959b-faf4-4d7c-92ee-301b360f27be	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
57e1959b-faf4-4d7c-92ee-301b360f27be	1138c5d3-b50a-48e0-87ae-9869887fb7c7
57e1959b-faf4-4d7c-92ee-301b360f27be	712d150e-5bba-418a-b72b-6cd1fd2d1498
dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	9b8fe3b3-d05c-454d-a628-bfc0393569b9
dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	1138c5d3-b50a-48e0-87ae-9869887fb7c7
dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	712d150e-5bba-418a-b72b-6cd1fd2d1498
1ba734e6-4b01-4222-91e1-d2500e592b96	9b8fe3b3-d05c-454d-a628-bfc0393569b9
1ba734e6-4b01-4222-91e1-d2500e592b96	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
1ba734e6-4b01-4222-91e1-d2500e592b96	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
1ba734e6-4b01-4222-91e1-d2500e592b96	1138c5d3-b50a-48e0-87ae-9869887fb7c7
1ba734e6-4b01-4222-91e1-d2500e592b96	712d150e-5bba-418a-b72b-6cd1fd2d1498
35400c09-bb22-4a91-9d8c-d8ab2b1de6ee	9b8fe3b3-d05c-454d-a628-bfc0393569b9
35400c09-bb22-4a91-9d8c-d8ab2b1de6ee	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
35400c09-bb22-4a91-9d8c-d8ab2b1de6ee	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
35400c09-bb22-4a91-9d8c-d8ab2b1de6ee	1138c5d3-b50a-48e0-87ae-9869887fb7c7
35400c09-bb22-4a91-9d8c-d8ab2b1de6ee	712d150e-5bba-418a-b72b-6cd1fd2d1498
f69cb9bd-ee8f-4788-91cd-5c1d032da04f	9b8fe3b3-d05c-454d-a628-bfc0393569b9
f69cb9bd-ee8f-4788-91cd-5c1d032da04f	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
f69cb9bd-ee8f-4788-91cd-5c1d032da04f	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
f69cb9bd-ee8f-4788-91cd-5c1d032da04f	1138c5d3-b50a-48e0-87ae-9869887fb7c7
f69cb9bd-ee8f-4788-91cd-5c1d032da04f	712d150e-5bba-418a-b72b-6cd1fd2d1498
4d3dff12-829a-4192-ae57-486089d44833	9b8fe3b3-d05c-454d-a628-bfc0393569b9
4d3dff12-829a-4192-ae57-486089d44833	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
4d3dff12-829a-4192-ae57-486089d44833	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
4d3dff12-829a-4192-ae57-486089d44833	1138c5d3-b50a-48e0-87ae-9869887fb7c7
4d3dff12-829a-4192-ae57-486089d44833	712d150e-5bba-418a-b72b-6cd1fd2d1498
975d7681-2241-40a3-9646-5c6b9dfb33d7	9b8fe3b3-d05c-454d-a628-bfc0393569b9
975d7681-2241-40a3-9646-5c6b9dfb33d7	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
975d7681-2241-40a3-9646-5c6b9dfb33d7	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
975d7681-2241-40a3-9646-5c6b9dfb33d7	1138c5d3-b50a-48e0-87ae-9869887fb7c7
975d7681-2241-40a3-9646-5c6b9dfb33d7	712d150e-5bba-418a-b72b-6cd1fd2d1498
01cc4302-c375-4825-8846-ec5a7e0d0bdd	9b8fe3b3-d05c-454d-a628-bfc0393569b9
01cc4302-c375-4825-8846-ec5a7e0d0bdd	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
01cc4302-c375-4825-8846-ec5a7e0d0bdd	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
01cc4302-c375-4825-8846-ec5a7e0d0bdd	1138c5d3-b50a-48e0-87ae-9869887fb7c7
01cc4302-c375-4825-8846-ec5a7e0d0bdd	712d150e-5bba-418a-b72b-6cd1fd2d1498
c3a44b6f-84d5-4faf-b011-58bd8effce4f	9b8fe3b3-d05c-454d-a628-bfc0393569b9
c3a44b6f-84d5-4faf-b011-58bd8effce4f	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
c3a44b6f-84d5-4faf-b011-58bd8effce4f	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
c3a44b6f-84d5-4faf-b011-58bd8effce4f	1138c5d3-b50a-48e0-87ae-9869887fb7c7
c3a44b6f-84d5-4faf-b011-58bd8effce4f	712d150e-5bba-418a-b72b-6cd1fd2d1498
36d5c710-676c-477a-96d1-75a9203cea78	9b8fe3b3-d05c-454d-a628-bfc0393569b9
36d5c710-676c-477a-96d1-75a9203cea78	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
36d5c710-676c-477a-96d1-75a9203cea78	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
36d5c710-676c-477a-96d1-75a9203cea78	1138c5d3-b50a-48e0-87ae-9869887fb7c7
36d5c710-676c-477a-96d1-75a9203cea78	712d150e-5bba-418a-b72b-6cd1fd2d1498
893514f9-cade-46c9-9cc8-7eddab2edc6f	9b8fe3b3-d05c-454d-a628-bfc0393569b9
893514f9-cade-46c9-9cc8-7eddab2edc6f	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
893514f9-cade-46c9-9cc8-7eddab2edc6f	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
893514f9-cade-46c9-9cc8-7eddab2edc6f	1138c5d3-b50a-48e0-87ae-9869887fb7c7
893514f9-cade-46c9-9cc8-7eddab2edc6f	712d150e-5bba-418a-b72b-6cd1fd2d1498
856bc9ff-cd35-4c5c-a5bc-1a37fd29b3ed	9b8fe3b3-d05c-454d-a628-bfc0393569b9
856bc9ff-cd35-4c5c-a5bc-1a37fd29b3ed	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
856bc9ff-cd35-4c5c-a5bc-1a37fd29b3ed	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
856bc9ff-cd35-4c5c-a5bc-1a37fd29b3ed	1138c5d3-b50a-48e0-87ae-9869887fb7c7
856bc9ff-cd35-4c5c-a5bc-1a37fd29b3ed	712d150e-5bba-418a-b72b-6cd1fd2d1498
8905f724-5a30-46f2-a619-ec191f18808e	9b8fe3b3-d05c-454d-a628-bfc0393569b9
8905f724-5a30-46f2-a619-ec191f18808e	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
8905f724-5a30-46f2-a619-ec191f18808e	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
8905f724-5a30-46f2-a619-ec191f18808e	1138c5d3-b50a-48e0-87ae-9869887fb7c7
8905f724-5a30-46f2-a619-ec191f18808e	712d150e-5bba-418a-b72b-6cd1fd2d1498
79836a59-4ee9-47d5-846f-1742fb05aee6	9b8fe3b3-d05c-454d-a628-bfc0393569b9
79836a59-4ee9-47d5-846f-1742fb05aee6	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
79836a59-4ee9-47d5-846f-1742fb05aee6	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
79836a59-4ee9-47d5-846f-1742fb05aee6	1138c5d3-b50a-48e0-87ae-9869887fb7c7
79836a59-4ee9-47d5-846f-1742fb05aee6	712d150e-5bba-418a-b72b-6cd1fd2d1498
25b10d8f-a473-4108-b4a3-c5f9a35eb0a1	9b8fe3b3-d05c-454d-a628-bfc0393569b9
25b10d8f-a473-4108-b4a3-c5f9a35eb0a1	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
25b10d8f-a473-4108-b4a3-c5f9a35eb0a1	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
25b10d8f-a473-4108-b4a3-c5f9a35eb0a1	1138c5d3-b50a-48e0-87ae-9869887fb7c7
25b10d8f-a473-4108-b4a3-c5f9a35eb0a1	712d150e-5bba-418a-b72b-6cd1fd2d1498
0abf321d-7e89-4d9a-ad54-4145a28b69e2	9b8fe3b3-d05c-454d-a628-bfc0393569b9
0abf321d-7e89-4d9a-ad54-4145a28b69e2	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
0abf321d-7e89-4d9a-ad54-4145a28b69e2	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
0abf321d-7e89-4d9a-ad54-4145a28b69e2	1138c5d3-b50a-48e0-87ae-9869887fb7c7
0abf321d-7e89-4d9a-ad54-4145a28b69e2	712d150e-5bba-418a-b72b-6cd1fd2d1498
250f3a0d-3ca9-416c-bd27-88a6969a2094	9b8fe3b3-d05c-454d-a628-bfc0393569b9
250f3a0d-3ca9-416c-bd27-88a6969a2094	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
250f3a0d-3ca9-416c-bd27-88a6969a2094	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
250f3a0d-3ca9-416c-bd27-88a6969a2094	1138c5d3-b50a-48e0-87ae-9869887fb7c7
250f3a0d-3ca9-416c-bd27-88a6969a2094	712d150e-5bba-418a-b72b-6cd1fd2d1498
0eb2de4f-7f59-45cd-b826-98587d328ed3	9b8fe3b3-d05c-454d-a628-bfc0393569b9
0eb2de4f-7f59-45cd-b826-98587d328ed3	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
0eb2de4f-7f59-45cd-b826-98587d328ed3	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
0eb2de4f-7f59-45cd-b826-98587d328ed3	1138c5d3-b50a-48e0-87ae-9869887fb7c7
0eb2de4f-7f59-45cd-b826-98587d328ed3	712d150e-5bba-418a-b72b-6cd1fd2d1498
2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f	9b8fe3b3-d05c-454d-a628-bfc0393569b9
2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f	1138c5d3-b50a-48e0-87ae-9869887fb7c7
2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f	712d150e-5bba-418a-b72b-6cd1fd2d1498
951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	9b8fe3b3-d05c-454d-a628-bfc0393569b9
951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	1138c5d3-b50a-48e0-87ae-9869887fb7c7
951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	712d150e-5bba-418a-b72b-6cd1fd2d1498
a1e80a20-cbbb-4372-8f8f-e49dea3ab032	9b8fe3b3-d05c-454d-a628-bfc0393569b9
a1e80a20-cbbb-4372-8f8f-e49dea3ab032	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
a1e80a20-cbbb-4372-8f8f-e49dea3ab032	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
a1e80a20-cbbb-4372-8f8f-e49dea3ab032	1138c5d3-b50a-48e0-87ae-9869887fb7c7
a1e80a20-cbbb-4372-8f8f-e49dea3ab032	712d150e-5bba-418a-b72b-6cd1fd2d1498
634ce05d-fbcf-4ba2-808c-6de5fac46614	9b8fe3b3-d05c-454d-a628-bfc0393569b9
634ce05d-fbcf-4ba2-808c-6de5fac46614	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
634ce05d-fbcf-4ba2-808c-6de5fac46614	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
634ce05d-fbcf-4ba2-808c-6de5fac46614	1138c5d3-b50a-48e0-87ae-9869887fb7c7
634ce05d-fbcf-4ba2-808c-6de5fac46614	712d150e-5bba-418a-b72b-6cd1fd2d1498
c851eed2-8b95-477f-8cdc-0894cd6697c9	9b8fe3b3-d05c-454d-a628-bfc0393569b9
c851eed2-8b95-477f-8cdc-0894cd6697c9	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
c851eed2-8b95-477f-8cdc-0894cd6697c9	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
c851eed2-8b95-477f-8cdc-0894cd6697c9	1138c5d3-b50a-48e0-87ae-9869887fb7c7
c851eed2-8b95-477f-8cdc-0894cd6697c9	712d150e-5bba-418a-b72b-6cd1fd2d1498
5ffe02e0-aec8-4ff0-bc82-e32629a415ab	9b8fe3b3-d05c-454d-a628-bfc0393569b9
5ffe02e0-aec8-4ff0-bc82-e32629a415ab	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
5ffe02e0-aec8-4ff0-bc82-e32629a415ab	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
5ffe02e0-aec8-4ff0-bc82-e32629a415ab	1138c5d3-b50a-48e0-87ae-9869887fb7c7
5ffe02e0-aec8-4ff0-bc82-e32629a415ab	712d150e-5bba-418a-b72b-6cd1fd2d1498
4f37c471-67f8-4638-a2c5-4698b4537e67	9b8fe3b3-d05c-454d-a628-bfc0393569b9
4f37c471-67f8-4638-a2c5-4698b4537e67	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
4f37c471-67f8-4638-a2c5-4698b4537e67	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
4f37c471-67f8-4638-a2c5-4698b4537e67	1138c5d3-b50a-48e0-87ae-9869887fb7c7
4f37c471-67f8-4638-a2c5-4698b4537e67	712d150e-5bba-418a-b72b-6cd1fd2d1498
8b1e25ce-31da-414f-b403-2b17c98812f7	9b8fe3b3-d05c-454d-a628-bfc0393569b9
8b1e25ce-31da-414f-b403-2b17c98812f7	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
8b1e25ce-31da-414f-b403-2b17c98812f7	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
8b1e25ce-31da-414f-b403-2b17c98812f7	1138c5d3-b50a-48e0-87ae-9869887fb7c7
8b1e25ce-31da-414f-b403-2b17c98812f7	712d150e-5bba-418a-b72b-6cd1fd2d1498
28c2a934-59ec-4b4b-b5ac-267347915858	9b8fe3b3-d05c-454d-a628-bfc0393569b9
28c2a934-59ec-4b4b-b5ac-267347915858	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
28c2a934-59ec-4b4b-b5ac-267347915858	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
28c2a934-59ec-4b4b-b5ac-267347915858	1138c5d3-b50a-48e0-87ae-9869887fb7c7
28c2a934-59ec-4b4b-b5ac-267347915858	712d150e-5bba-418a-b72b-6cd1fd2d1498
e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	9b8fe3b3-d05c-454d-a628-bfc0393569b9
e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	1138c5d3-b50a-48e0-87ae-9869887fb7c7
e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	712d150e-5bba-418a-b72b-6cd1fd2d1498
410b9433-2b8f-48b8-b25b-6261b6430ef5	9b8fe3b3-d05c-454d-a628-bfc0393569b9
410b9433-2b8f-48b8-b25b-6261b6430ef5	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
410b9433-2b8f-48b8-b25b-6261b6430ef5	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
410b9433-2b8f-48b8-b25b-6261b6430ef5	1138c5d3-b50a-48e0-87ae-9869887fb7c7
410b9433-2b8f-48b8-b25b-6261b6430ef5	712d150e-5bba-418a-b72b-6cd1fd2d1498
52f135bf-088a-47d2-a338-97acfdd583b4	9b8fe3b3-d05c-454d-a628-bfc0393569b9
52f135bf-088a-47d2-a338-97acfdd583b4	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
52f135bf-088a-47d2-a338-97acfdd583b4	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
52f135bf-088a-47d2-a338-97acfdd583b4	1138c5d3-b50a-48e0-87ae-9869887fb7c7
52f135bf-088a-47d2-a338-97acfdd583b4	712d150e-5bba-418a-b72b-6cd1fd2d1498
7984b8d8-66f9-419c-9e6c-d8f47cc3866a	9b8fe3b3-d05c-454d-a628-bfc0393569b9
7984b8d8-66f9-419c-9e6c-d8f47cc3866a	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
7984b8d8-66f9-419c-9e6c-d8f47cc3866a	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
7984b8d8-66f9-419c-9e6c-d8f47cc3866a	1138c5d3-b50a-48e0-87ae-9869887fb7c7
7984b8d8-66f9-419c-9e6c-d8f47cc3866a	712d150e-5bba-418a-b72b-6cd1fd2d1498
19a21c4c-444b-46ed-8b89-f50ae80fd2fe	9b8fe3b3-d05c-454d-a628-bfc0393569b9
19a21c4c-444b-46ed-8b89-f50ae80fd2fe	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
19a21c4c-444b-46ed-8b89-f50ae80fd2fe	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
19a21c4c-444b-46ed-8b89-f50ae80fd2fe	1138c5d3-b50a-48e0-87ae-9869887fb7c7
19a21c4c-444b-46ed-8b89-f50ae80fd2fe	712d150e-5bba-418a-b72b-6cd1fd2d1498
794b4a96-9b68-4b28-8158-d4370637c5ba	9b8fe3b3-d05c-454d-a628-bfc0393569b9
794b4a96-9b68-4b28-8158-d4370637c5ba	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
794b4a96-9b68-4b28-8158-d4370637c5ba	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
794b4a96-9b68-4b28-8158-d4370637c5ba	1138c5d3-b50a-48e0-87ae-9869887fb7c7
794b4a96-9b68-4b28-8158-d4370637c5ba	712d150e-5bba-418a-b72b-6cd1fd2d1498
14e03b06-ef7f-4985-9fcf-e45be502de4d	9b8fe3b3-d05c-454d-a628-bfc0393569b9
14e03b06-ef7f-4985-9fcf-e45be502de4d	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
14e03b06-ef7f-4985-9fcf-e45be502de4d	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
14e03b06-ef7f-4985-9fcf-e45be502de4d	1138c5d3-b50a-48e0-87ae-9869887fb7c7
14e03b06-ef7f-4985-9fcf-e45be502de4d	712d150e-5bba-418a-b72b-6cd1fd2d1498
cca575a4-5d04-4862-91b9-62f74609f4be	9b8fe3b3-d05c-454d-a628-bfc0393569b9
cca575a4-5d04-4862-91b9-62f74609f4be	e1df1d0b-b6b8-477a-94f5-8a1639d27cd3
cca575a4-5d04-4862-91b9-62f74609f4be	ff0359d2-932f-4f9b-a1aa-ddfda15fd496
cca575a4-5d04-4862-91b9-62f74609f4be	1138c5d3-b50a-48e0-87ae-9869887fb7c7
cca575a4-5d04-4862-91b9-62f74609f4be	712d150e-5bba-418a-b72b-6cd1fd2d1498
\.


--
-- Data for Name: PropertyImage; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."PropertyImage" (id, "propertyId", url, "publicId", "altText", category, "isPrimary", "sortOrder", "createdAt") FROM stdin;
decc7a83-e412-486d-a6c8-1d1daee8bb36	f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.27
4863419e-93a5-4adb-8928-4b090f73ce53	f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.27
aae0bd4d-76c4-4ca3-9d00-437b7cf72f1c	2dee3cf6-e277-42a7-bd0a-26251085c2f8	https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.284
7e898e7e-8b31-4a0a-9ce5-44809421578f	2dee3cf6-e277-42a7-bd0a-26251085c2f8	https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.284
bcc8571c-c951-458b-8850-0f6531778a86	3d706643-c306-4137-8f3a-75821742e1e4	https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	t	0	2026-10-17 09:49:07.29
f7a2267c-a5e5-4583-9f05-26a85a35b6c3	3d706643-c306-4137-8f3a-75821742e1e4	https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80	\N	\N	BEDROOM	f	0	2026-10-17 09:49:07.29
8463150f-ad99-482e-aafb-8c7a7b1d883d	b181220c-ade8-4851-855a-9b4219b24e3b	https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.298
b303d5d1-c117-4344-8a0c-518e2e3e7eca	d3cda819-376c-44b2-9d5b-020469dca00b	https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80	\N	\N	BEDROOM	t	0	2026-10-17 09:49:07.304
f9edd176-790c-4217-85ce-22041e1aa829	0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.309
2e47b799-1a07-49eb-b125-1945ebc6599a	0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.309
038dd81b-fd9e-4090-b9e9-b7597805e605	6e9f432a-c360-4ce6-9b47-a4d155d253e3	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.315
ca07b44c-fd25-42de-bc02-074e6843cf91	6e9f432a-c360-4ce6-9b47-a4d155d253e3	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.315
c07f5dec-6e25-48fa-81f3-708b7c5ae58b	53e9612a-38f2-406f-badf-104613ba3226	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.319
d9ee6f04-7ce5-428c-8f63-cd170e6550d9	53e9612a-38f2-406f-badf-104613ba3226	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.319
85b63103-b701-4175-a887-e51687b00a0c	91f12b03-cc80-4162-a664-593c0c078ce4	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.323
68069b06-ea3e-4a4a-8e7a-b38111e9a8a1	91f12b03-cc80-4162-a664-593c0c078ce4	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.323
3ad2f4fe-f83d-4bd7-98ab-738b95aec625	33ca08aa-4a9a-4eb5-81e5-b098381cd4e6	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.331
f2d1bacf-010c-4e06-aab3-346353faf3c1	33ca08aa-4a9a-4eb5-81e5-b098381cd4e6	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.331
03de38de-71da-47b3-8177-a8cde0c0fb2b	57e1959b-faf4-4d7c-92ee-301b360f27be	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.336
5796e804-67c3-45fe-b241-53bf9808e5e7	57e1959b-faf4-4d7c-92ee-301b360f27be	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.336
6cac15b2-46d7-42da-9ced-621d6a41cce7	dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.34
257dfeb1-2b3d-4320-9221-dc5ef4b719bd	dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.34
55d7ca83-9541-408c-8e6b-a05bbfdf23ca	1ba734e6-4b01-4222-91e1-d2500e592b96	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.347
703bd46e-e025-4c02-92df-0e1a9e2c5cd1	1ba734e6-4b01-4222-91e1-d2500e592b96	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.347
51ed1e38-c2bf-4099-b086-e8a84ca8dc76	35400c09-bb22-4a91-9d8c-d8ab2b1de6ee	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.352
687f6162-bc68-4f12-95eb-522594247ff3	35400c09-bb22-4a91-9d8c-d8ab2b1de6ee	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.352
9b52a906-a92e-4e82-a371-08c4e253cf6e	f69cb9bd-ee8f-4788-91cd-5c1d032da04f	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.356
a085c440-5cf3-46b1-80b8-b56e3c669c92	f69cb9bd-ee8f-4788-91cd-5c1d032da04f	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.356
2647e769-22ea-44c9-b466-3219ed279a88	4d3dff12-829a-4192-ae57-486089d44833	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.36
949a7eb6-f92e-40b2-916e-99576df54e36	4d3dff12-829a-4192-ae57-486089d44833	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.36
9600376b-be8b-4754-8eb6-4f4807acd234	975d7681-2241-40a3-9646-5c6b9dfb33d7	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.367
c46b7433-e3fd-4fb9-a04d-c29aae2651e1	975d7681-2241-40a3-9646-5c6b9dfb33d7	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.367
c1c2650e-bec1-4974-b6b9-0211fc84d013	01cc4302-c375-4825-8846-ec5a7e0d0bdd	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.37
222b13e1-5952-4b7d-ad62-d2d2ab2ee6ea	01cc4302-c375-4825-8846-ec5a7e0d0bdd	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.37
f2baebc4-5bac-4e0e-ba85-8bc08e0ed990	c3a44b6f-84d5-4faf-b011-58bd8effce4f	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.375
e11a2386-82c5-4dcc-a5dd-b8a0ce2fe7cf	c3a44b6f-84d5-4faf-b011-58bd8effce4f	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.375
9d5c3ef7-d199-4ddf-bb66-182ecbe44ffb	36d5c710-676c-477a-96d1-75a9203cea78	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.383
dab9533f-822a-4c48-8719-eb5e9f4da133	36d5c710-676c-477a-96d1-75a9203cea78	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.383
9318f8f8-ab73-4e2d-be53-49314e79e05b	893514f9-cade-46c9-9cc8-7eddab2edc6f	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.387
89c282e0-6313-487d-be3a-947d391b83ed	893514f9-cade-46c9-9cc8-7eddab2edc6f	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.387
2a082a77-ed42-4939-9c2d-c5fe9d908020	856bc9ff-cd35-4c5c-a5bc-1a37fd29b3ed	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.391
cb96b47e-6044-4893-8c01-f74db777045f	856bc9ff-cd35-4c5c-a5bc-1a37fd29b3ed	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.391
5a616a4d-59e1-44a9-a25e-ca955b5b983f	8905f724-5a30-46f2-a619-ec191f18808e	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.398
1ca3bbf6-c13d-4384-a28b-426ab499b697	8905f724-5a30-46f2-a619-ec191f18808e	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.398
b3328eba-6fed-43b7-b5f0-aeef0420a3bc	79836a59-4ee9-47d5-846f-1742fb05aee6	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.402
d0345c19-d1bf-4e4d-ab57-18ff701dbfb9	79836a59-4ee9-47d5-846f-1742fb05aee6	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.402
7ef7c7c5-7067-46c9-873d-200b8631b9e7	25b10d8f-a473-4108-b4a3-c5f9a35eb0a1	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.406
4facc61b-a4c8-49ea-9ab3-659d02f630f2	25b10d8f-a473-4108-b4a3-c5f9a35eb0a1	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.406
03c801b7-f774-44f2-acdf-589fb38afe5d	0abf321d-7e89-4d9a-ad54-4145a28b69e2	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.411
7beea9a7-4a48-4f1b-8ecc-5efd635fa228	0abf321d-7e89-4d9a-ad54-4145a28b69e2	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.411
708801d3-57e9-4c84-8b8d-0093261b223c	250f3a0d-3ca9-416c-bd27-88a6969a2094	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.417
220a5287-2ceb-4cb5-b68e-2a97e67d9bb9	250f3a0d-3ca9-416c-bd27-88a6969a2094	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.417
62111cb3-1a9f-4405-b69d-af5fc6573102	0eb2de4f-7f59-45cd-b826-98587d328ed3	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.421
5a02caf5-dc8c-4b8d-9295-0ac18cbdd95e	0eb2de4f-7f59-45cd-b826-98587d328ed3	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.421
8e117ab1-c423-4af1-940a-dd472cabd79a	2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.425
1210a1f6-5e55-48ed-8f42-5d93858cdf06	2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.425
60826161-b561-460e-8e3e-7df3acaf8858	951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.432
52356dbc-cf0a-4d60-a927-be43828c37fd	951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.432
9b380cb6-1fb9-495b-bbb8-dfb8a3f8099d	a1e80a20-cbbb-4372-8f8f-e49dea3ab032	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.436
8825c055-3d23-4277-b354-afe9138bd395	a1e80a20-cbbb-4372-8f8f-e49dea3ab032	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.436
9da12d02-f0e4-43ff-8c1e-7e6728395802	634ce05d-fbcf-4ba2-808c-6de5fac46614	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.44
6885522a-bb54-4aec-99f9-23d1b84db290	634ce05d-fbcf-4ba2-808c-6de5fac46614	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.44
633b4d67-0dd8-4460-adf7-b79c269933d4	c851eed2-8b95-477f-8cdc-0894cd6697c9	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.446
fbeec612-18ee-4b26-8a6e-3566eb0422c5	c851eed2-8b95-477f-8cdc-0894cd6697c9	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.446
5823b331-e65f-4a84-b1f4-de2457c915c2	5ffe02e0-aec8-4ff0-bc82-e32629a415ab	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.451
27e411da-8a19-4712-bcdd-ce30073f1571	5ffe02e0-aec8-4ff0-bc82-e32629a415ab	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.451
c9cad7d9-79dd-4c91-b9df-7ff4812048a9	4f37c471-67f8-4638-a2c5-4698b4537e67	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.455
1d0ebc1b-0421-4623-9b60-012c52c5958f	4f37c471-67f8-4638-a2c5-4698b4537e67	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.455
fa27776a-ae1f-43e8-8d00-f6cbbdce5843	8b1e25ce-31da-414f-b403-2b17c98812f7	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.459
45ea2757-67f9-44e6-95dc-94a34a9f1999	8b1e25ce-31da-414f-b403-2b17c98812f7	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.459
ddcecb3a-a6a6-4411-a8d7-d641dc19e98f	28c2a934-59ec-4b4b-b5ac-267347915858	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.466
6fabeb67-3a29-4ab3-8c2b-883dcb978a2c	28c2a934-59ec-4b4b-b5ac-267347915858	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.466
c2bb097f-f563-4168-a737-27222d811451	e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.47
30a2440f-813d-4d40-b0b9-760a17df82b1	e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.47
5948a383-1610-4ad9-a33f-b0979bd9d2b3	410b9433-2b8f-48b8-b25b-6261b6430ef5	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.474
8fee0507-638e-4578-bcd9-032a4c2fa496	410b9433-2b8f-48b8-b25b-6261b6430ef5	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.474
51d7e0b4-76ad-44b3-98fd-33f13fa8232b	52f135bf-088a-47d2-a338-97acfdd583b4	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.481
990de9b5-7d58-4aa3-89ce-e7f9aa3e626c	52f135bf-088a-47d2-a338-97acfdd583b4	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.481
a369ca43-21c8-4c59-9f5d-1b27a7185e25	7984b8d8-66f9-419c-9e6c-d8f47cc3866a	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.486
648a1ba5-22fa-4214-acec-4cff8ca4977b	7984b8d8-66f9-419c-9e6c-d8f47cc3866a	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.486
ce85e2ef-794c-4269-9827-032d85b856d5	19a21c4c-444b-46ed-8b89-f50ae80fd2fe	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.489
b1e5cd1a-6ab6-4af8-84d5-2e04d68577b1	19a21c4c-444b-46ed-8b89-f50ae80fd2fe	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.489
a31f594d-8e8d-466a-861a-d336e6091234	794b4a96-9b68-4b28-8158-d4370637c5ba	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.494
d5a0eeed-3acf-460e-b9d2-ab587f364ee7	794b4a96-9b68-4b28-8158-d4370637c5ba	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.494
dce89ea2-fbcc-499c-ae2c-7f089e162cf0	14e03b06-ef7f-4985-9fcf-e45be502de4d	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.5
f985d4b6-0c21-48b8-a63e-aa74a81925e8	14e03b06-ef7f-4985-9fcf-e45be502de4d	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.5
76a0465d-9018-4445-b195-9346709cf028	cca575a4-5d04-4862-91b9-62f74609f4be	https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80	\N	\N	EXTERIOR	t	0	2026-10-17 09:49:07.505
94c9570e-3fcb-4881-8f7d-88b9edf0d49f	cca575a4-5d04-4862-91b9-62f74609f4be	https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80	\N	\N	INTERIOR	f	0	2026-10-17 09:49:07.505
\.


--
-- Data for Name: PropertyReport; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."PropertyReport" (id, "propertyId", "reporterId", reason, details, "createdAt") FROM stdin;
\.


--
-- Data for Name: PropertyRequirement; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."PropertyRequirement" (id, "requirementCode", service, category, subcategory, "propertyType", city, location, bhk, "customBhk", "siteSize", "siteFacing", "preferredDeveloper", acres, "industrialArea", purpose, rooms, "additionalDetails", specifications, "contactNumber", email, "userName", "userId", "isGuest", status, "adminNotes", "assignedAdminId", "createdAt", "updatedAt") FROM stdin;
f7daf476-4e56-44e6-b5d8-9ec8d8dc7e4e	REQ-2026-3780	Buying	Commercial	Hotel	HOTEL	Mumbai	Andheri East	\N	\N	\N	\N	\N	\N	\N	\N	45	\N	{"city": "Mumbai", "rooms": 45, "service": "Buying", "category": "Commercial", "location": "Andheri East", "subcategory": "Hotel"}	9988776655	\N	Grand Hospitality Group	\N	t	NEW	\N	\N	2026-10-18 19:24:56.396	2026-10-18 19:24:56.396
72f2237e-22e8-4f14-a31c-a50f5e3d5788	REQ-2026-7898	Buying	Houses	Villa	VILLA	Bengaluru	Sarjapur Road	4	5	\N	\N	\N	\N	\N	\N	\N	Looking for gated community villa with East facing entrance.	{"bhk": 4, "city": "Bengaluru", "service": "Buying", "category": "Houses", "location": "Sarjapur Road", "customBhk": 5, "subcategory": "Villa"}	9876543210	buyer.guest@example.com	Rahul Sharma	\N	t	UNDER_REVIEW	Client called on 19-Oct. Prefers villa in Sobha or Prestige community with 3500+ sq.ft.	\N	2026-10-18 19:24:56.23	2026-10-18 19:24:57.336
87ceb9fc-fa58-4968-81af-786f4e7e96b2	REQ-2026-9255	Buying	Houses	Bungalow	INDEPENDENT_HOUSE	Bengaluru	HSR Layout	4	\N	\N	\N	\N	\N	\N	\N	\N	Need private garden and 2-car covered parking.	{"bhk": 4, "city": "Bengaluru", "service": "Buying", "category": "Houses", "location": "HSR Layout", "subcategory": "Bungalow"}	9988771122	admin@rentahouse.in	Rajesh Kumar	876cba10-abb8-4741-bfb8-0290d86579e6	f	CONTACTED	Agent assigned: Rakesh (9876543210). 2 prospective bungalows shortlisted.	\N	2026-10-18 19:37:00.928	2026-10-18 19:37:01.09
39a815b7-e3a4-4066-8fd3-298883f55e7b	REQ-TEST-4842	Buying	House	Apartment Flat	\N	Bangalore	Indiranagar	3	\N	\N	\N	\N	\N	\N	\N	\N	\N	{"bhk": 3, "city": "Bangalore", "budget": 9000000, "location": "Indiranagar"}	9876543210	buyer.test@example.com	Rahul Sharma (Test Buyer)	\N	f	MATCHED	\N	\N	2026-10-20 07:33:14.844	2026-10-20 07:33:24.291
69edf76e-a019-4bdb-a37a-3264e15fbeb9	REQ-2026-1120	Buying	Houses	Apartment Flat	APARTMENT	Bengaluru	Indiranagar	3	\N	\N	\N	\N	\N	\N	\N	\N	High-floor flat with good ventilation.	{"bhk": 3, "city": "Bengaluru", "service": "Buying", "category": "Houses", "location": "Indiranagar", "subcategory": "Apartment Flat"}	9876543210	admin@rentahouse.in	Rajesh Kumar	876cba10-abb8-4741-bfb8-0290d86579e6	f	MATCHED	\N	\N	2026-10-18 19:25:42.401	2026-10-20 07:33:24.269
b0bd9bc7-df6f-4e33-b234-ff3d6661302a	REQ-2026-9613	Buying	Houses	Apartment Flat	\N	hublli	madni Colony	1	\N	\N	\N	\N	\N	\N	\N	\N	need house	{"bhk": 1, "city": "hublli", "service": "Buying", "category": "houses", "location": "madni Colony", "displayBhk": "1 BHK", "subcategory": "Apartment Flat"}	9876543210	admin@rentahouse.in	Rajesh Kumar	876cba10-abb8-4741-bfb8-0290d86579e6	f	MATCHED	\N	\N	2026-10-19 13:31:40.078	2026-10-20 07:33:24.282
af41c829-b0f2-499d-8dcb-4e678d01531f	REQ-2026-6633	Buying	Houses	Apartment Flat	\N	hubli	madni colony	2	\N	\N	\N	\N	\N	\N	\N	\N	\N	{"bhk": 2, "city": "hubli", "service": "Buying", "category": "houses", "location": "madni colony", "displayBhk": "2 BHK", "subcategory": "Apartment Flat"}	9876543210	admin@rentahouse.in	Rajesh Kumar	876cba10-abb8-4741-bfb8-0290d86579e6	f	MATCHED		\N	2026-10-19 13:43:52.155	2026-10-20 07:33:24.286
218fa1b8-3e43-4880-94bc-a4c89f6c9a53	REQ-2026-8106	Buying	Houses	Independent House	\N	dharwad	rajatgiri	1	\N	\N	\N	\N	\N	\N	\N	\N	\N	{"bhk": 1, "city": "dharwad", "service": "Buying", "category": "houses", "location": "rajatgiri", "displayBhk": "1 BHK", "subcategory": "Independent House"}	9876543210	admin@rentahouse.in	Rajesh Kumar	876cba10-abb8-4741-bfb8-0290d86579e6	f	MATCHED	\N	\N	2026-10-20 09:52:58.947	2026-10-20 09:52:59.472
698f17b4-f0f5-460b-8d28-475c247af75c	REQ-2026-1801	Buying	Houses	Bungalow	\N	Dharwad	Rajatgiri	4	\N	\N	\N	\N	\N	\N	\N	\N	\N	{"bhk": 4, "city": "Dharwad", "service": "Buying", "category": "houses", "location": "Rajatgiri", "displayBhk": "4 BHK", "subcategory": "Bungalow"}	9876543210	admin@rentahouse.in	Rajesh Kumar	876cba10-abb8-4741-bfb8-0290d86579e6	f	MATCHED	\N	\N	2026-10-19 13:47:06.668	2026-10-20 09:54:51.651
8204e2e2-e8a5-4db7-9da5-2d4330193ad9	REQ-2026-8169	Buying	Houses	Villa	VILLA	Bengaluru	Sarjapur Road	4	5	\N	\N	\N	\N	\N	\N	\N	Looking for gated community villa with East facing entrance.	{"bhk": 4, "city": "Bengaluru", "service": "Buying", "category": "Houses", "location": "Sarjapur Road", "customBhk": 5, "subcategory": "Villa"}	9876543210	buyer.guest@example.com	Rahul Sharma	\N	t	MATCHED	\N	\N	2026-10-18 19:24:27.62	2026-10-20 14:33:07.205
101be602-e1ac-4051-b885-1e67f48f3c96	REQ-2026-5323	Buying	Lands	Plots	PLOT	Hyderabad	Gachibowli	\N	\N	2400 sq.ft (40x60)	North	\N	\N	\N	\N	\N	\N	{"city": "Hyderabad", "service": "Buying", "category": "Lands", "location": "Gachibowli", "siteSize": "2400 sq.ft (40x60)", "siteFacing": "North", "subcategory": "Plots"}	9123456780	\N	Ananya Reddy	\N	t	MATCHED	\N	\N	2026-10-18 19:24:27.729	2026-10-20 14:33:07.742
393ab493-817d-4aa5-bbfe-ceced156f17d	REQ-2026-3012	Buying	Lands	Plots	PLOT	Hyderabad	Gachibowli	\N	\N	2400 sq.ft (40x60)	North	\N	\N	\N	\N	\N	\N	{"city": "Hyderabad", "service": "Buying", "category": "Lands", "location": "Gachibowli", "siteSize": "2400 sq.ft (40x60)", "siteFacing": "North", "subcategory": "Plots"}	9123456780	\N	Ananya Reddy	\N	t	MATCHED	\N	\N	2026-10-18 19:24:56.29	2026-10-20 14:33:07.77
9b370107-cdc2-4a7c-a984-e1c0dd418a84	REQ-2026-3380	Buying	Industrial	Industrial Building	INDUSTRIAL_BUILDING	Pune	Hinjewadi Phase 2	\N	\N	\N	\N	\N	\N	\N	Automobile Spare Parts Warehousing & Logistics	\N	\N	{"city": "Pune", "purpose": "Automobile Spare Parts Warehousing & Logistics", "service": "Buying", "category": "Industrial", "location": "Hinjewadi Phase 2", "subcategory": "Industrial Building"}	9811223344	\N	Vikram Logistics	\N	t	MATCHED	\N	\N	2026-10-18 19:24:27.789	2026-10-20 14:33:08.078
988d090e-fc17-4f7a-af10-4f282409ed0c	REQ-2026-7052	Buying	Industrial	Industrial Building	INDUSTRIAL_BUILDING	Pune	Hinjewadi Phase 2	\N	\N	\N	\N	\N	\N	\N	Automobile Spare Parts Warehousing & Logistics	\N	\N	{"city": "Pune", "purpose": "Automobile Spare Parts Warehousing & Logistics", "service": "Buying", "category": "Industrial", "location": "Hinjewadi Phase 2", "subcategory": "Industrial Building"}	9811223344	\N	Vikram Logistics	\N	t	MATCHED	\N	\N	2026-10-18 19:24:56.338	2026-10-20 14:33:08.099
3ef821e1-8a97-4cf7-9dd3-f4027c64c3cb	REQ-2026-2828	Buying	Houses	Villa	\N	Bengaluru	Whitefield	\N	5	\N	\N	\N	\N	\N	\N	\N	\N	{"city": "Bengaluru", "service": "Buying", "category": "Houses", "location": "Whitefield", "customBhk": 5, "subcategory": "Villa"}	9988776655	\N	Guest Seeker	\N	t	MATCHED	\N	\N	2026-10-19 12:43:17.235	2026-10-20 14:33:08.828
a06ea811-de0e-4f26-9a0b-24e6d4e6f193	REQ-2026-5884	Buying	Houses	Villa	\N	Bengaluru	Whitefield	\N	5	\N	\N	\N	\N	\N	\N	\N	\N	{"city": "Bengaluru", "service": "Buying", "category": "Houses", "location": "Whitefield", "customBhk": 5, "subcategory": "Villa"}	9988776655	\N	Guest Seeker	\N	t	MATCHED	\N	\N	2026-10-19 12:43:54.138	2026-10-20 14:33:08.853
f90e5e30-7e7a-440f-a76e-1e9889ab93e7	REQ-2026-3255	Leasing	House	Apartment Flat	\N	hubli	madni	1	\N	\N	\N	\N	\N	\N	\N	\N	\N	{"bhk": 1, "city": "hubli", "budget": 500000, "service": "Leasing", "category": "House", "location": "madni", "customBhk": null, "tenantType": "Nuclear Family", "leaseBudget": 500000, "subcategory": "Apartment Flat", "monthlyBudget": 500000}	9876543210	admin@rentahouse.in	Rajesh Kumar	876cba10-abb8-4741-bfb8-0290d86579e6	f	MATCHED	\N	\N	2026-10-20 15:27:29.392	2026-12-13 06:33:41.77
c5bbd55a-c6a8-4b14-b27c-1ca244423ca1	REQ-2026-1096	Buying	Houses	Studio Apartment	STUDIO_APARTMENT	Gurugram	Cyber City	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	{"city": "Gurugram", "service": "Buying", "category": "Houses", "location": "Cyber City", "subcategory": "Studio Apartment"}	9711223344	\N	Pooja Verma	\N	t	MATCHED	\N	\N	2026-10-18 19:24:56.449	2026-12-13 06:33:42.424
8d74af96-fadb-439a-ad77-f87f4c7785ca	REQ-2026-3338	PG / Sharing	House	Apartment Flat	\N	Dharwad	Rajatgiri	2	\N	\N	\N	\N	\N	\N	\N	\N	\N	{"bhk": 2, "city": "Dharwad", "budget": 8000, "service": "PG / Sharing", "category": "House", "location": "Rajatgiri", "customBhk": null, "tenantType": "Single", "leaseBudget": 8000, "subcategory": "Apartment Flat", "pricingBasis": "Per Person", "monthlyBudget": 8000, "furnishingStatus": "Fully Furnished", "accommodationType": "Double Sharing"}	9876543210	\N	Ramesh Student	\N	t	MATCHED	\N	\N	2026-10-20 15:59:01.433	2026-10-20 15:59:01.464
c542ed5c-16b7-4180-814f-9db5fc2cb879	REQ-2026-7434	Leasing	House	Apartment Flat	\N	hubli	Madani Colony, Gokul Road	2	\N	\N	\N	\N	\N	\N	\N	\N	\N	{"bhk": 2, "city": "hubli", "budget": 1000000, "service": "Leasing", "category": "House", "location": "Madani Colony, Gokul Road", "customBhk": null, "tenantType": "Nuclear Family", "leaseBudget": 1000000, "subcategory": "Apartment Flat", "pricingBasis": "Per Person", "monthlyBudget": 1000000, "furnishingStatus": null, "accommodationType": "Single Room"}	09900167168	rizwane.nadaf@gmail.com	Rizwanemohammad Husen	\N	t	MATCHED	\N	\N	2026-10-28 05:55:19.423	2026-10-28 05:55:20.944
\.


--
-- Data for Name: ReService; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ReService" (id, slug, name, description, icon, "displayOrder", "isActive", "showOnHome", "isSystem", config, "createdAt", "updatedAt") FROM stdin;
65c6add6-8afa-420e-a881-19b05416fb64	selling	Selling	List and sell your property with verified buyers and legal assistance.	BadgeCheck	2	t	t	t	\N	2026-10-19 12:26:20.822	2026-10-19 12:26:20.822
d090f509-1c8c-489f-bbc7-f2501d4fec6e	renting	Renting	Explore verified rental homes, apartments, and commercial workspaces.	Key	3	t	t	t	\N	2026-10-19 12:26:20.825	2026-10-19 12:26:20.825
03d9b2a3-42e4-44c9-8b7b-e89e87e8f1cd	leasing	Leasing	Long-term corporate leases for office, retail, and industrial facilities.	Building	4	t	t	t	\N	2026-10-19 12:26:20.826	2026-10-19 12:26:20.826
c477b098-4dfd-4427-83eb-b060493c59c9	pg_sharing	PG/Sharing	Co-living spaces and paying guest accommodations for students and professionals.	Users	5	t	t	t	\N	2026-10-19 12:26:20.828	2026-10-19 12:26:20.828
e4b591d7-8e49-4a63-a3ee-eef708315700	maintenance	Maintenance	Complete home repair, painting, deep cleaning, electrical, and plumbing solutions.	Wrench	6	t	t	t	\N	2026-10-19 12:26:20.83	2026-10-19 12:26:20.83
cc1a4e1d-0c76-4a86-9562-f0b919e454fb	inspection	Inspection	Pre-purchase physical inspection, structural auditing, and valuation reports.	ClipboardCheck	7	t	t	t	\N	2026-10-19 12:26:20.831	2026-10-19 12:26:20.831
c151ab12-d94c-49ad-afbe-73c80308055d	document_drafting	Document Drafting	Custom draft rental agreements, sale deeds, MOUs, and lease contracts.	FileEdit	8	t	t	t	\N	2026-10-19 12:26:20.832	2026-10-19 12:26:20.832
e814e3f4-af7a-4efc-a1b1-9b0b43421153	documentation	Documentation	Title searches, Khata registration, encumbrance certificates, and stamp duty assistance.	FileText	9	t	t	t	\N	2026-10-19 12:26:20.833	2026-10-19 12:26:20.833
fb6154e2-190b-46e8-b63d-6a8b02907569	legal_reference	Legal Reference	RERA legal consultation, property dispute resolution, and advocate advisory.	Scale	10	t	t	t	\N	2026-10-19 12:26:20.834	2026-10-19 12:26:20.834
1d38613b-88cf-496d-9ee6-99039ebd56fa	buying	Buying	Find, verify, and purchase residential, commercial, industrial, or land properties.	Home	1	t	t	t	\N	2026-10-19 12:26:20.81	2026-12-13 06:31:30.218
\.


--
-- Data for Name: RecentlyViewed; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."RecentlyViewed" (id, "userId", "propertyId", "viewedAt") FROM stdin;
\.


--
-- Data for Name: RequirementMatch; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."RequirementMatch" (id, "requirementId", "propertyId", "matchedFields", "matchReason", "actionStatus", "actionNotes", "notifiedAdmin", "notifiedAt", "createdAt", "updatedAt") FROM stdin;
6f75a053-c594-480d-a97f-afe4c79a815d	69edf76e-a019-4bdb-a37a-3264e15fbeb9	e5acd507-d489-4a7d-aec9-08d9cc169192	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 07:40:41.129	2026-12-13 06:33:43.136
4b5fd018-a176-459a-b098-12307ed93a44	b0bd9bc7-df6f-4e33-b234-ff3d6661302a	e5acd507-d489-4a7d-aec9-08d9cc169192	{Service,City,Location,Category,Subcategory,BHK}	Service (Buying) • City (hublli) • Location (madni colony) • Category (House) • Subcategory (Apartment Flat) • 1 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 07:40:41.167	2026-12-13 06:33:43.141
cc9d2441-3a1a-42a5-97cf-b099a4ab08bb	af41c829-b0f2-499d-8dcb-4e678d01531f	e5acd507-d489-4a7d-aec9-08d9cc169192	{Service,Location,Category,Subcategory}	Service (Buying) • Location (madni colony) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 07:40:41.198	2026-12-13 06:33:43.146
71c9e6a2-0581-43d1-90ea-78b2f0df8788	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	e5acd507-d489-4a7d-aec9-08d9cc169192	{Service,Category,BHK}	Service (Buying) • Category (House) • 1 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 09:52:59.46	2026-12-13 06:33:43.152
c1162fc3-066c-4dd3-8671-5e9676e0a3e1	b0bd9bc7-df6f-4e33-b234-ff3d6661302a	737aa6fb-bef3-4bf4-bb50-e27f3444d630	{Service,Category,BHK}	Service (Buying) • Category (House) • 1 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 09:54:51.729	2026-12-13 06:33:43.171
cadd0920-262e-4f92-8005-1c8b5247c4e0	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	737aa6fb-bef3-4bf4-bb50-e27f3444d630	{Service,City,Location,Category,Subcategory,BHK}	Service (Buying) • City (Dharwad) • Location (Rajatgiri) • Category (House) • Subcategory (Independent House) • 1 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 09:54:51.786	2026-12-13 06:33:43.177
495c8e18-387d-45c4-9884-3b98ad856213	698f17b4-f0f5-460b-8d28-475c247af75c	737aa6fb-bef3-4bf4-bb50-e27f3444d630	{Service,City,Location,Category}	Service (Buying) • City (Dharwad) • Location (Rajatgiri) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 09:54:51.632	2026-12-13 06:33:43.186
ec024cd3-48dc-4cec-9d02-72ebdcdea28a	72f2237e-22e8-4f14-a31c-a50f5e3d5788	dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	{Service,City,BHK}	Service (Buying) • City (Bengaluru) • 4 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.249	2026-12-13 06:33:41.06
9b8b8db9-792c-42bc-83eb-3238095283ae	87ceb9fc-fa58-4968-81af-786f4e7e96b2	dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	{Service,City,BHK}	Service (Buying) • City (Bengaluru) • 4 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.277	2026-12-13 06:33:41.069
aa2f3c0d-c9a4-4c68-88f5-c07d709ad1aa	8204e2e2-e8a5-4db7-9da5-2d4330193ad9	dbf6b97f-d9b2-4ae4-8504-37fc3d46edfa	{Service,City,BHK}	Service (Buying) • City (Bengaluru) • 4 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.187	2026-12-13 06:33:41.075
4c48f52d-13b9-4fd1-9e86-dba332322751	72f2237e-22e8-4f14-a31c-a50f5e3d5788	2dee3cf6-e277-42a7-bd0a-26251085c2f8	{Service,City,Location,Category,Subcategory}	Service (Buying) • City (Bengaluru) • Location (Sarjapur Road) • Category (House) • Subcategory (Villa)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.328	2026-12-13 06:33:41.094
836d91a9-fe57-4802-b166-11336b67720a	69edf76e-a019-4bdb-a37a-3264e15fbeb9	2dee3cf6-e277-42a7-bd0a-26251085c2f8	{Service,City,Category,BHK}	Service (Buying) • City (Bengaluru) • Category (House) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.352	2026-12-13 06:33:41.147
95c7f759-6c37-4bdc-aad2-225af0b048c0	8204e2e2-e8a5-4db7-9da5-2d4330193ad9	2dee3cf6-e277-42a7-bd0a-26251085c2f8	{Service,City,Location,Category,Subcategory}	Service (Buying) • City (Bengaluru) • Location (Sarjapur Road) • Category (House) • Subcategory (Villa)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.373	2026-12-13 06:33:41.156
b78a09ad-1bee-4178-a6ee-beb35f77a186	69edf76e-a019-4bdb-a37a-3264e15fbeb9	f69cb9bd-ee8f-4788-91cd-5c1d032da04f	{Service,City,Category,BHK}	Service (Buying) • City (Bengaluru) • Category (House) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.431	2026-12-13 06:33:41.352
1f82998c-cfe0-41e5-9807-eff4148220d5	72f2237e-22e8-4f14-a31c-a50f5e3d5788	79836a59-4ee9-47d5-846f-1742fb05aee6	{Service,City,Category,BHK}	Service (Buying) • City (Bengaluru) • Category (House) • 4 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.567	2026-12-13 06:33:41.623
51319015-962a-45e3-aaf5-7800d7d0f769	87ceb9fc-fa58-4968-81af-786f4e7e96b2	79836a59-4ee9-47d5-846f-1742fb05aee6	{Service,City,Category,BHK}	Service (Buying) • City (Bengaluru) • Category (House) • 4 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.595	2026-12-13 06:33:41.63
eae4d703-1074-47ab-b58b-02f4e8043007	8204e2e2-e8a5-4db7-9da5-2d4330193ad9	79836a59-4ee9-47d5-846f-1742fb05aee6	{Service,City,Category,BHK}	Service (Buying) • City (Bengaluru) • Category (House) • 4 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.627	2026-12-13 06:33:41.701
66835013-815f-4d9a-88e4-c982006429a4	101be602-e1ac-4051-b885-1e67f48f3c96	951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	{Service,City,Facing}	Service (Buying) • City (Hyderabad) • Facing (NORTH)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.737	2026-12-13 06:33:42.075
0d62ab97-0853-45c6-adc4-356cd462b122	393ab493-817d-4aa5-bbfe-ceced156f17d	951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	{Service,City,Facing}	Service (Buying) • City (Hyderabad) • Facing (NORTH)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.767	2026-12-13 06:33:42.084
05a29f3d-a2df-4fe1-ab4d-f124edb300bf	39a815b7-e3a4-4066-8fd3-298883f55e7b	765b0a74-f99c-48bd-99af-5fa08bc4e54c	{Service,City,Location,Category,Subcategory,BHK}	Service (Buying) • City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:07.973	2026-12-13 06:33:42.733
204aecc6-8ec4-43f7-bb9c-a9d1ced5bf8f	69edf76e-a019-4bdb-a37a-3264e15fbeb9	765b0a74-f99c-48bd-99af-5fa08bc4e54c	{Service,Location,Category,Subcategory,BHK}	Service (Buying) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08	2026-12-13 06:33:42.739
de627eac-606a-4ac6-8be7-d4863d5e14e6	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	032d6f9b-4ee2-4f8c-bd20-d136ec6da79d	{Service,Category,BHK}	Service (Buying) • Category (House) • 1 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 09:52:59.367	2026-12-13 06:33:43.115
b3d75ecd-faaf-43da-a251-ee2e2d640082	39a815b7-e3a4-4066-8fd3-298883f55e7b	e5acd507-d489-4a7d-aec9-08d9cc169192	{Service,Category,Subcategory,Budget}	Service (Buying) • Category (House) • Subcategory (Apartment Flat) • Price Match	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 07:40:41.067	2026-12-13 06:33:43.129
0fe1fc36-708f-4ec2-856c-8a12c1744e90	988d090e-fc17-4f7a-af10-4f282409ed0c	7752bd3e-eafe-41cc-83bc-16409f8053d4	{Service,City,Category,Subcategory}	Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.097	2026-12-13 06:33:42.772
23c70442-8a10-4d96-8d5f-5757e2bcad6a	39a815b7-e3a4-4066-8fd3-298883f55e7b	aa330a59-3794-49ed-b8d0-be06bfa8d4d7	{Service,City,Location,Category,Subcategory,BHK}	Service (Buying) • City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.133	2026-12-13 06:33:42.788
7ee913c5-adb8-4f40-9cb1-2d277ff66520	69edf76e-a019-4bdb-a37a-3264e15fbeb9	aa330a59-3794-49ed-b8d0-be06bfa8d4d7	{Service,Location,Category,Subcategory,BHK}	Service (Buying) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.154	2026-12-13 06:33:42.792
853d5069-a7ed-41d1-8def-3f79cfbbf704	b0bd9bc7-df6f-4e33-b234-ff3d6661302a	aa330a59-3794-49ed-b8d0-be06bfa8d4d7	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.172	2026-12-13 06:33:42.796
3d19cd6b-16f6-4285-b86f-10008ca8bc8c	af41c829-b0f2-499d-8dcb-4e678d01531f	aa330a59-3794-49ed-b8d0-be06bfa8d4d7	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.193	2026-12-13 06:33:42.802
6a907376-9735-48f6-87c8-8d5f56a6cbf6	9b370107-cdc2-4a7c-a984-e1c0dd418a84	e434c4a9-3986-4c2e-8806-a5e5c324e8e2	{Service,City,Category,Subcategory}	Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.237	2026-12-13 06:33:42.822
3ce1b6fe-227b-4023-bac2-9d59589c8880	988d090e-fc17-4f7a-af10-4f282409ed0c	e434c4a9-3986-4c2e-8806-a5e5c324e8e2	{Service,City,Category,Subcategory}	Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.267	2026-12-13 06:33:42.834
23fef327-2561-4390-b723-41032bf0f9a5	39a815b7-e3a4-4066-8fd3-298883f55e7b	2d6987a8-c57d-49a6-941c-ae56c0f2f944	{Service,City,Location,Category,Subcategory,BHK}	Service (Buying) • City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.3	2026-12-13 06:33:42.855
77971615-288b-483f-a623-fb9892b053f5	69edf76e-a019-4bdb-a37a-3264e15fbeb9	2d6987a8-c57d-49a6-941c-ae56c0f2f944	{Service,Location,Category,Subcategory,BHK}	Service (Buying) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.32	2026-12-13 06:33:42.861
17c86949-e2e6-474d-bfe5-ef8a5b16ab1d	b0bd9bc7-df6f-4e33-b234-ff3d6661302a	2d6987a8-c57d-49a6-941c-ae56c0f2f944	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.343	2026-12-13 06:33:42.868
36fe1b70-23e9-4008-83b3-1b5254aca441	af41c829-b0f2-499d-8dcb-4e678d01531f	2d6987a8-c57d-49a6-941c-ae56c0f2f944	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.378	2026-12-13 06:33:42.873
fe9eb071-3040-4336-b046-be3669bb5240	9b370107-cdc2-4a7c-a984-e1c0dd418a84	23eab6b9-e40f-40d3-b7a9-198d8f31726b	{Service,City,Category,Subcategory}	Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.413	2026-12-13 06:33:42.889
31cbb953-5b61-4fe3-8812-79d011e09ecb	988d090e-fc17-4f7a-af10-4f282409ed0c	23eab6b9-e40f-40d3-b7a9-198d8f31726b	{Service,City,Category,Subcategory}	Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.432	2026-12-13 06:33:42.896
819681af-17a3-4b35-8744-3d133aaa165e	9b370107-cdc2-4a7c-a984-e1c0dd418a84	8e7e6d94-5fb4-4fc4-9825-f8b9ad8dc9ca	{Service,City,Category,Subcategory}	Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.475	2026-12-13 06:33:42.911
4998aa88-dd25-49af-b38c-687e0e7b7da6	988d090e-fc17-4f7a-af10-4f282409ed0c	8e7e6d94-5fb4-4fc4-9825-f8b9ad8dc9ca	{Service,City,Category,Subcategory}	Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.496	2026-12-13 06:33:42.917
d0a3bb00-024f-428b-a875-58f7b18adcd4	39a815b7-e3a4-4066-8fd3-298883f55e7b	e97516a6-17a6-44f9-be56-0f5fe66dded9	{Service,City,Location,Category,Subcategory,BHK}	Service (Buying) • City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.527	2026-12-13 06:33:42.931
ba81782c-d799-44cb-91ac-6924f68823b1	69edf76e-a019-4bdb-a37a-3264e15fbeb9	e97516a6-17a6-44f9-be56-0f5fe66dded9	{Service,Location,Category,Subcategory,BHK}	Service (Buying) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.549	2026-12-13 06:33:42.937
13dd38bc-6865-4998-b782-d0749ed13d1f	b0bd9bc7-df6f-4e33-b234-ff3d6661302a	e97516a6-17a6-44f9-be56-0f5fe66dded9	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.568	2026-12-13 06:33:42.943
830cdf11-56b2-4030-bf8f-be58c6190b52	af41c829-b0f2-499d-8dcb-4e678d01531f	e97516a6-17a6-44f9-be56-0f5fe66dded9	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.593	2026-12-13 06:33:42.948
07306ec4-0c21-4407-b265-b9d21b2226bf	9b370107-cdc2-4a7c-a984-e1c0dd418a84	e236e331-87f3-4188-8a68-c8f2ac23dd96	{Service,City,Category,Subcategory}	Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.633	2026-12-13 06:33:42.963
b9bf8b4b-b7e1-4609-ba93-f9d3ccec113b	988d090e-fc17-4f7a-af10-4f282409ed0c	e236e331-87f3-4188-8a68-c8f2ac23dd96	{Service,City,Category,Subcategory}	Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.664	2026-12-13 06:33:42.969
71a56450-f5d1-4180-b0a6-e1474ea65a78	af41c829-b0f2-499d-8dcb-4e678d01531f	765b0a74-f99c-48bd-99af-5fa08bc4e54c	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.045	2026-12-13 06:33:42.751
ce011eee-c210-4b21-b575-e2d86aedf18d	69edf76e-a019-4bdb-a37a-3264e15fbeb9	e7df1086-0bfe-4022-9b10-f573af9bd210	{Service,Location,Category,Subcategory,BHK}	Service (Buying) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.72	2026-12-13 06:33:42.992
caea3f1b-8518-488c-947f-92511b7e9be7	b0bd9bc7-df6f-4e33-b234-ff3d6661302a	e7df1086-0bfe-4022-9b10-f573af9bd210	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.747	2026-12-13 06:33:42.997
b6a257b5-07f2-4d48-b2a5-579bd99da98d	af41c829-b0f2-499d-8dcb-4e678d01531f	e7df1086-0bfe-4022-9b10-f573af9bd210	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.781	2026-12-13 06:33:43.006
02508235-0c01-41c9-bc77-4caa048e95fa	72f2237e-22e8-4f14-a31c-a50f5e3d5788	dfcc6e20-a52b-4a0a-b6ac-da639972cb84	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Villa)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.808	2026-12-13 06:33:43.022
92ef8f9b-175b-44b8-9d07-b59dcc8a279b	39a815b7-e3a4-4066-8fd3-298883f55e7b	dfcc6e20-a52b-4a0a-b6ac-da639972cb84	{Service,City,Category,BHK}	Service (Buying) • City (Bangalore) • Category (House) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.878	2026-12-13 06:33:43.027
2381acd0-a930-4b74-9042-962ee64a0f49	69edf76e-a019-4bdb-a37a-3264e15fbeb9	dfcc6e20-a52b-4a0a-b6ac-da639972cb84	{Service,Category,BHK}	Service (Buying) • Category (House) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.9	2026-12-13 06:33:43.035
215a5203-4d18-42eb-828d-31ee248d6133	8204e2e2-e8a5-4db7-9da5-2d4330193ad9	dfcc6e20-a52b-4a0a-b6ac-da639972cb84	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Villa)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.916	2026-12-13 06:33:43.042
4fc7bdb6-688e-4b5b-82b7-864c38270855	3ef821e1-8a97-4cf7-9dd3-f4027c64c3cb	dfcc6e20-a52b-4a0a-b6ac-da639972cb84	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Villa)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.825	2026-12-13 06:33:43.048
ed67337b-abb4-41b1-be6a-67bf4bccceca	a06ea811-de0e-4f26-9a0b-24e6d4e6f193	dfcc6e20-a52b-4a0a-b6ac-da639972cb84	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Villa)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.851	2026-12-13 06:33:43.055
45836f1f-783f-452c-985f-807945db4aa2	101be602-e1ac-4051-b885-1e67f48f3c96	a639277f-309b-461e-88a5-3ba92c42b4a0	{Service,Category,Subcategory,Size}	Service (Buying) • Category (Lands) • Subcategory (Plots) • Size (40x60)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.943	2026-12-13 06:33:43.071
b302d15e-ef26-47b7-83e2-4fdf1b2def37	393ab493-817d-4aa5-bbfe-ceced156f17d	a639277f-309b-461e-88a5-3ba92c42b4a0	{Service,Category,Subcategory,Size}	Service (Buying) • Category (Lands) • Subcategory (Plots) • Size (40x60)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.966	2026-12-13 06:33:43.077
e4405a85-77ef-4280-bc43-78861f1ac20c	39a815b7-e3a4-4066-8fd3-298883f55e7b	032d6f9b-4ee2-4f8c-bd20-d136ec6da79d	{Service,Category,Subcategory,Budget}	Service (Buying) • Category (House) • Subcategory (Apartment Flat) • Price Match	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:09	2026-12-13 06:33:43.093
cde12343-dbdf-4220-bd40-d16038b49502	69edf76e-a019-4bdb-a37a-3264e15fbeb9	032d6f9b-4ee2-4f8c-bd20-d136ec6da79d	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:09.02	2026-12-13 06:33:43.099
efd0b869-177b-4179-bae5-fa1b1e17b937	b0bd9bc7-df6f-4e33-b234-ff3d6661302a	032d6f9b-4ee2-4f8c-bd20-d136ec6da79d	{Service,Location,Category,Subcategory,BHK}	Service (Buying) • Location (Madni Colony) • Category (House) • Subcategory (Apartment Flat) • 1 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:09.046	2026-12-13 06:33:43.105
5a23e42c-91e9-494d-8260-cd1899faab66	af41c829-b0f2-499d-8dcb-4e678d01531f	032d6f9b-4ee2-4f8c-bd20-d136ec6da79d	{Service,City,Location,Category,Subcategory}	Service (Buying) • City (Hubli) • Location (Madni Colony) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:09.086	2026-12-13 06:33:43.11
b12b6106-51aa-422f-a0f7-cabb35a1017b	8d74af96-fadb-439a-ad77-f87f4c7785ca	f294a65f-c25d-40f3-9b0b-53db89a4e756	{Service,City,Location,Category,Subcategory,BHK,"Pricing Basis","Rental Budget",Furnishing,"Tenant Type"}	Service (PG / Sharing) • City (Dharwad) • Location (Rajatgiri) • Category (House) • Subcategory (Apartment Flat) • 2 BHK • Per Person • Budget Match • Furnishing (FULLY_FURNISHED) • Tenant (Single)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 15:59:01.46	2026-12-13 06:33:43.282
a5662254-3a42-409d-a399-a9fa4c99f3c9	8d74af96-fadb-439a-ad77-f87f4c7785ca	d3cda819-376c-44b2-9d5b-020469dca00b	{Service,"Rental Ad",Furnishing,"Tenant Type"}	Service (Rental Ad for PG/Sharing) • Furnishing (FULLY_FURNISHED) • Tenant (Single)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 16:29:28.012	2026-12-13 06:33:40.695
5d3ef424-2313-4b9b-b517-e6cc8bbc5d48	8d74af96-fadb-439a-ad77-f87f4c7785ca	35400c09-bb22-4a91-9d8c-d8ab2b1de6ee	{Service,"Rental Ad",Category,Subcategory,BHK,"Tenant Type"}	Service (Rental Ad for PG/Sharing) • Category (House) • Subcategory (Apartment Flat) • 2 BHK • Tenant (Single)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 16:29:28.019	2026-12-13 06:33:41.245
f5f7acea-5a70-4424-b445-a4dfe4829f80	8d74af96-fadb-439a-ad77-f87f4c7785ca	8905f724-5a30-46f2-a619-ec191f18808e	{Service,"Rental Ad",Category,Subcategory,"Tenant Type"}	Service (Rental Ad for PG/Sharing) • Category (House) • Subcategory (Apartment Flat) • Tenant (Single)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 16:29:28.025	2026-12-13 06:33:41.592
19da40c1-6db5-4207-88a1-29f5329a0214	b0bd9bc7-df6f-4e33-b234-ff3d6661302a	765b0a74-f99c-48bd-99af-5fa08bc4e54c	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Apartment Flat)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.029	2026-12-13 06:33:42.745
137e7926-95ab-4f2d-8765-a4600741712c	9b370107-cdc2-4a7c-a984-e1c0dd418a84	7752bd3e-eafe-41cc-83bc-16409f8053d4	{Service,City,Category,Subcategory}	Service (Buying) • City (Pune) • Category (Industrial) • Subcategory (Industrial Building)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.075	2026-12-13 06:33:42.765
a7a97d56-1405-4a58-be4f-090576a9c2a2	39a815b7-e3a4-4066-8fd3-298883f55e7b	e7df1086-0bfe-4022-9b10-f573af9bd210	{Service,City,Location,Category,Subcategory,BHK}	Service (Buying) • City (Bangalore) • Location (Indiranagar) • Category (House) • Subcategory (Apartment Flat) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 14:33:08.7	2026-12-13 06:33:42.986
0c374944-9651-47cc-b1ac-be83a4fa2a0e	8d74af96-fadb-439a-ad77-f87f4c7785ca	3d706643-c306-4137-8f3a-75821742e1e4	{Service,"Rental Ad",Category,Subcategory,Furnishing,"Tenant Type"}	Service (Rental Ad for PG/Sharing) • Category (House) • Subcategory (Apartment Flat) • Furnishing (FULLY_FURNISHED) • Tenant (Single)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 16:29:27.989	2026-12-13 06:33:40.658
d192543e-cbbf-4b31-aba1-90bcb9a9bed1	72f2237e-22e8-4f14-a31c-a50f5e3d5788	0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:40.713	2026-12-13 06:33:40.713
f5db396b-060c-4781-a859-ef8d86444617	87ceb9fc-fa58-4968-81af-786f4e7e96b2	0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:40.754	2026-12-13 06:33:40.754
51f9f032-5347-4861-8952-02c69499d200	69edf76e-a019-4bdb-a37a-3264e15fbeb9	0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:40.781	2026-12-13 06:33:40.781
c0aff92a-fefe-4a22-939b-2ebf978d6167	af41c829-b0f2-499d-8dcb-4e678d01531f	0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	{Service,Category,BHK}	Service (Buying) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:40.812	2026-12-13 06:33:40.812
209701d5-3dbc-4b47-94c4-8fc754b07fdd	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:40.845	2026-12-13 06:33:40.845
d8cca5d7-0dd1-49c3-9505-4511c81566ea	8204e2e2-e8a5-4db7-9da5-2d4330193ad9	0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:40.873	2026-12-13 06:33:40.873
06109ed6-6464-4fe0-a892-8653d56ccfc3	3ef821e1-8a97-4cf7-9dd3-f4027c64c3cb	0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:40.903	2026-12-13 06:33:40.903
d5b86d5a-bfe2-4d4c-87aa-3e2d2815a2c1	a06ea811-de0e-4f26-9a0b-24e6d4e6f193	0e9c4cd0-a2cf-44cd-9b4e-9abff3f8c1f0	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:40.961	2026-12-13 06:33:40.961
47d931a1-ad99-48dc-93b7-4102b3162393	87ceb9fc-fa58-4968-81af-786f4e7e96b2	2dee3cf6-e277-42a7-bd0a-26251085c2f8	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.1	2026-12-13 06:33:41.1
cac438ef-5349-4724-a830-a7162a18dbb7	39a815b7-e3a4-4066-8fd3-298883f55e7b	2dee3cf6-e277-42a7-bd0a-26251085c2f8	{Service,Category,BHK}	Service (Buying) • Category (House) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.123	2026-12-13 06:33:41.123
0ce847ba-e2f6-4457-a0d8-150224963dde	3ef821e1-8a97-4cf7-9dd3-f4027c64c3cb	2dee3cf6-e277-42a7-bd0a-26251085c2f8	{Service,City,Category,Subcategory}	Service (Buying) • City (Bengaluru) • Category (House) • Subcategory (Villa)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.162	2026-12-13 06:33:41.162
1732504c-99ff-4e3e-93f6-5cafa8e3805b	a06ea811-de0e-4f26-9a0b-24e6d4e6f193	2dee3cf6-e277-42a7-bd0a-26251085c2f8	{Service,City,Category,Subcategory}	Service (Buying) • City (Bengaluru) • Category (House) • Subcategory (Villa)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.188	2026-12-13 06:33:41.188
e95fd939-4e80-4156-8456-2a861fec0bc3	72f2237e-22e8-4f14-a31c-a50f5e3d5788	f69cb9bd-ee8f-4788-91cd-5c1d032da04f	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.27	2026-12-13 06:33:41.27
ca762bcf-1351-48d0-ad32-42e166531af0	c542ed5c-16b7-4180-814f-9db5fc2cb879	2f0c8fbd-8864-4a80-8b0d-e9a4ec90c03f	{Service,Category,BHK}	Service (Leasing) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-28 05:55:19.898	2026-12-13 06:33:41.967
7b7d4f50-8c8a-487c-ba6a-19bad1bb8050	c542ed5c-16b7-4180-814f-9db5fc2cb879	a1e80a20-cbbb-4372-8f8f-e49dea3ab032	{Service,Category,BHK}	Service (Leasing) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-28 05:55:20.011	2026-12-13 06:33:42.102
a231f23b-c0be-43be-acce-1e3c5fc837f0	c542ed5c-16b7-4180-814f-9db5fc2cb879	c851eed2-8b95-477f-8cdc-0894cd6697c9	{Service,Category,BHK}	Service (Leasing) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-28 05:55:20.132	2026-12-13 06:33:42.162
1480dfe5-7b7f-460a-b5c5-ab68b863fbec	c542ed5c-16b7-4180-814f-9db5fc2cb879	4f37c471-67f8-4638-a2c5-4698b4537e67	{Service,Category,BHK}	Service (Leasing) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-28 05:55:20.291	2026-12-13 06:33:42.236
6d7f8a00-c29b-4f67-99ff-e77af3cefa58	c542ed5c-16b7-4180-814f-9db5fc2cb879	28c2a934-59ec-4b4b-b5ac-267347915858	{Service,Category,BHK}	Service (Leasing) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-28 05:55:20.455	2026-12-13 06:33:42.316
9d3471db-e2d8-4f67-874f-6f07c04e119e	c542ed5c-16b7-4180-814f-9db5fc2cb879	410b9433-2b8f-48b8-b25b-6261b6430ef5	{Service,Category,BHK}	Service (Leasing) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-28 05:55:20.572	2026-12-13 06:33:42.388
a565686c-cf7b-4b95-815c-b04cc04f15c7	c542ed5c-16b7-4180-814f-9db5fc2cb879	7984b8d8-66f9-419c-9e6c-d8f47cc3866a	{Service,Category,BHK}	Service (Leasing) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-28 05:55:20.68	2026-12-13 06:33:42.564
87ad84fc-379f-4afe-8a52-24b7d00b1390	c542ed5c-16b7-4180-814f-9db5fc2cb879	794b4a96-9b68-4b28-8158-d4370637c5ba	{Service,Category,BHK}	Service (Leasing) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-28 05:55:20.919	2026-12-13 06:33:42.629
00831b32-d8a2-4572-afcd-162326bf3851	8d74af96-fadb-439a-ad77-f87f4c7785ca	f9c47bcc-c4c5-4d4a-a02d-db69a1f10914	{Service,"Rental Ad",Category,Subcategory,BHK,"Tenant Type"}	Service (Rental Ad for PG/Sharing) • Category (House) • Subcategory (Apartment Flat) • 2 BHK • Tenant (Single)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 16:29:28.028	2026-12-13 06:33:42.716
e0318b1a-8614-4b49-85b7-3c63836de25b	8d74af96-fadb-439a-ad77-f87f4c7785ca	ed21435c-25c6-4250-b154-76fcbe87f8b2	{Service,"Rental Ad",City,Location,Category,Subcategory,BHK,"Rental Budget","Tenant Type"}	Service (Rental Ad for PG/Sharing) • City (Dharwad) • Location (Rajatgiri) • Category (House) • Subcategory (Apartment Flat) • 2 BHK • Budget Match • Tenant (Single)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 16:29:28.044	2026-12-13 06:33:43.318
2975179a-9255-4f8e-8be8-7eb0e633e462	87ceb9fc-fa58-4968-81af-786f4e7e96b2	f69cb9bd-ee8f-4788-91cd-5c1d032da04f	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.296	2026-12-13 06:33:41.296
3a2198a7-82ad-421a-b39e-51936c4ef968	39a815b7-e3a4-4066-8fd3-298883f55e7b	f69cb9bd-ee8f-4788-91cd-5c1d032da04f	{Service,Category,BHK}	Service (Buying) • Category (House) • 3 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.324	2026-12-13 06:33:41.324
fd2cfed0-e0f2-4d85-83af-099aa7346e4d	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	f69cb9bd-ee8f-4788-91cd-5c1d032da04f	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.359	2026-12-13 06:33:41.359
3f44bfe1-eb9c-4dc7-aa53-17c08a3f758d	8204e2e2-e8a5-4db7-9da5-2d4330193ad9	f69cb9bd-ee8f-4788-91cd-5c1d032da04f	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.391	2026-12-13 06:33:41.391
50ccb21a-7a7d-4ff2-b93b-cc1861ad9dc9	3ef821e1-8a97-4cf7-9dd3-f4027c64c3cb	f69cb9bd-ee8f-4788-91cd-5c1d032da04f	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.425	2026-12-13 06:33:41.425
54248119-7e64-4771-8dbd-da2898d7aa8b	a06ea811-de0e-4f26-9a0b-24e6d4e6f193	f69cb9bd-ee8f-4788-91cd-5c1d032da04f	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.449	2026-12-13 06:33:41.449
50838d52-8128-44e9-8e44-ea34b39e4c29	69edf76e-a019-4bdb-a37a-3264e15fbeb9	79836a59-4ee9-47d5-846f-1742fb05aee6	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.638	2026-12-13 06:33:41.638
6e9a5249-06d7-4785-b8c2-1a1941ffc454	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	79836a59-4ee9-47d5-846f-1742fb05aee6	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.658	2026-12-13 06:33:41.658
fc73ecf4-32a8-4f52-8fe3-b824fa582e9c	698f17b4-f0f5-460b-8d28-475c247af75c	79836a59-4ee9-47d5-846f-1742fb05aee6	{Service,Category,BHK}	Service (Buying) • Category (House) • 4 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.676	2026-12-13 06:33:41.676
ce03cdd2-125f-46b4-8272-6ef22465d7cb	3ef821e1-8a97-4cf7-9dd3-f4027c64c3cb	79836a59-4ee9-47d5-846f-1742fb05aee6	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.707	2026-12-13 06:33:41.707
d7cf41c7-396a-43ea-bc6f-afd407e0d6cf	a06ea811-de0e-4f26-9a0b-24e6d4e6f193	79836a59-4ee9-47d5-846f-1742fb05aee6	{Service,City,Category}	Service (Buying) • City (Bengaluru) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.729	2026-12-13 06:33:41.729
9e48e40c-0fa0-4547-8f95-25dbd3e2bd18	f90e5e30-7e7a-440f-a76e-1e9889ab93e7	25b10d8f-a473-4108-b4a3-c5f9a35eb0a1	{Service,Category,BHK}	Service (Leasing) • Category (House) • 1 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.764	2026-12-13 06:33:41.764
4f43c2b8-c2d8-4ecb-878f-bb328aca523b	af41c829-b0f2-499d-8dcb-4e678d01531f	0abf321d-7e89-4d9a-ad54-4145a28b69e2	{Service,Category,BHK}	Service (Buying) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.81	2026-12-13 06:33:41.81
f18b2614-b88e-4489-96a7-5acd2e28e8a2	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	0abf321d-7e89-4d9a-ad54-4145a28b69e2	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.837	2026-12-13 06:33:41.837
5cab1e02-5082-41b9-916c-88fc09422cd2	c542ed5c-16b7-4180-814f-9db5fc2cb879	250f3a0d-3ca9-416c-bd27-88a6969a2094	{Service,Category,BHK}	Service (Leasing) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-28 05:55:19.712	2026-12-13 06:33:41.879
52591d94-07a7-426a-a376-4977c7b24d0a	af41c829-b0f2-499d-8dcb-4e678d01531f	0eb2de4f-7f59-45cd-b826-98587d328ed3	{Service,Category,BHK}	Service (Buying) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.898	2026-12-13 06:33:41.898
9917a74a-9643-4172-9c78-57dc739b1f8c	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	0eb2de4f-7f59-45cd-b826-98587d328ed3	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:41.929	2026-12-13 06:33:41.929
08f37300-881e-46b4-82de-b58740cbf2fd	af41c829-b0f2-499d-8dcb-4e678d01531f	951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	{Service,Category,BHK}	Service (Buying) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.007	2026-12-13 06:33:42.007
643dc094-7ac0-46e8-a23d-1985ef45bf67	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	951dd90a-cc1e-46cc-acc5-54a8fc9aa79c	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.036	2026-12-13 06:33:42.036
5226475a-f3b4-4e64-a3d9-3cd7ab5b6731	af41c829-b0f2-499d-8dcb-4e678d01531f	634ce05d-fbcf-4ba2-808c-6de5fac46614	{Service,Category,BHK}	Service (Buying) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.117	2026-12-13 06:33:42.117
73db0e21-a1ce-4b38-813b-0715d4126522	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	634ce05d-fbcf-4ba2-808c-6de5fac46614	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.135	2026-12-13 06:33:42.135
3fecb184-07f4-43b9-bddb-3cefac030cdd	af41c829-b0f2-499d-8dcb-4e678d01531f	5ffe02e0-aec8-4ff0-bc82-e32629a415ab	{Service,Category,BHK}	Service (Buying) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.18	2026-12-13 06:33:42.18
3d4cd788-8e03-4ccd-a6e3-f1c740ad0bbb	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	5ffe02e0-aec8-4ff0-bc82-e32629a415ab	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.202	2026-12-13 06:33:42.202
06d30728-bf84-4601-b9e6-9c964bdfc320	af41c829-b0f2-499d-8dcb-4e678d01531f	8b1e25ce-31da-414f-b403-2b17c98812f7	{Service,Category,BHK}	Service (Buying) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.254	2026-12-13 06:33:42.254
8298b644-1b1b-4b59-8545-3685ca181a6d	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	8b1e25ce-31da-414f-b403-2b17c98812f7	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.276	2026-12-13 06:33:42.276
e9a2e45f-1d5a-4379-a498-967f35c6df3d	af41c829-b0f2-499d-8dcb-4e678d01531f	e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	{Service,Category,BHK}	Service (Buying) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.336	2026-12-13 06:33:42.336
827b8abf-5c16-4df3-9b53-f10e2ad0e6d5	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	e894cf91-0dd5-43a4-b412-8b2b1f8ae15b	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.358	2026-12-13 06:33:42.358
c6b2bcac-c9ab-4dcb-9926-ca25970ae987	c5bbd55a-c6a8-4b14-b27c-1ca244423ca1	52f135bf-088a-47d2-a338-97acfdd583b4	{Service,City,Category}	Service (Buying) • City (Gurugram) • Category (House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.418	2026-12-13 06:33:42.418
7dbb9cda-dd5d-4aaf-b9c1-5379c043498f	af41c829-b0f2-499d-8dcb-4e678d01531f	52f135bf-088a-47d2-a338-97acfdd583b4	{Service,Category,BHK}	Service (Buying) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.469	2026-12-13 06:33:42.469
00570525-61ef-4329-92d4-0e294eb48db8	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	52f135bf-088a-47d2-a338-97acfdd583b4	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.533	2026-12-13 06:33:42.533
4c89e693-39e0-4d81-a1c0-ba3fe8de665c	af41c829-b0f2-499d-8dcb-4e678d01531f	19a21c4c-444b-46ed-8b89-f50ae80fd2fe	{Service,Category,BHK}	Service (Buying) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.579	2026-12-13 06:33:42.579
0e42dce7-b978-499a-97ce-66913be59670	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	19a21c4c-444b-46ed-8b89-f50ae80fd2fe	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.604	2026-12-13 06:33:42.604
4f37ea4e-734e-4b75-8bda-7e262187fa93	c542ed5c-16b7-4180-814f-9db5fc2cb879	cca575a4-5d04-4862-91b9-62f74609f4be	{Service,Category,BHK}	Service (Leasing) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.642	2026-12-13 06:33:42.642
d7833481-fca5-4f06-b6f6-3bb410d7a879	af41c829-b0f2-499d-8dcb-4e678d01531f	14e03b06-ef7f-4985-9fcf-e45be502de4d	{Service,Category,BHK}	Service (Buying) • Category (House) • 2 BHK	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.669	2026-12-13 06:33:42.669
c78ed533-6ada-4e06-9de9-973b9a601b4a	218fa1b8-3e43-4880-94bc-a4c89f6c9a53	14e03b06-ef7f-4985-9fcf-e45be502de4d	{Service,Category,Subcategory}	Service (Buying) • Category (House) • Subcategory (Independent House)	WAITING_FOR_RESPONSE	\N	f	\N	2026-12-13 06:33:42.689	2026-12-13 06:33:42.689
ac9c3893-c030-41fd-a518-54cc4be217a5	8d74af96-fadb-439a-ad77-f87f4c7785ca	e8635d00-20ba-402e-9b4c-d7f7d59b99b0	{Service,"Rental Ad",Category,Subcategory,"Rental Budget","Tenant Type"}	Service (Rental Ad for PG/Sharing) • Category (House) • Subcategory (Apartment Flat) • Budget Match • Tenant (Single)	WAITING_FOR_RESPONSE	\N	f	\N	2026-10-20 16:29:28.037	2026-12-13 06:33:43.215
\.


--
-- Data for Name: Review; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Review" (id, "reviewerId", "agentProfileId", rating, comment, "createdAt") FROM stdin;
\.


--
-- Data for Name: ServiceAssignment; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ServiceAssignment" (id, "serviceId", "userId", "groupId", "canView", "canCreate", "canEdit", "canUpdate", "canDelete", "canPublish", "canRespondEmail", "createdAt", "updatedAt") FROM stdin;
56527ca3-436c-4c5d-b134-da33158c4882	1d38613b-88cf-496d-9ee6-99039ebd56fa	\N	ca6a9906-3314-460b-934a-6390a37d9094	t	f	f	t	f	f	t	2026-10-19 12:42:44.178	2026-10-19 13:53:31.523
\.


--
-- Data for Name: SystemSetting; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."SystemSetting" (key, value, "updatedAt") FROM stdin;
ads_test_mode	false	2026-10-18 11:11:41.32
coming_soon_configs_matrix	[{"id":"cs-home","pageKey":"home","pageName":"Home Page","pageType":"Home Page","isComingSoon":false,"remarks":"Default live state","route":"/","updatedAt":"2026-11-01T17:26:48.098Z","updatedBy":"876cba10-abb8-4741-bfb8-0290d86579e6","updatedByName":"Rajesh Kumar"},{"id":"cs-buying","pageKey":"buying","pageName":"Buying","pageType":"RE-Service","isComingSoon":false,"remarks":"Default live state","route":"/services/buying","updatedAt":"2026-11-01T17:26:48.102Z","updatedBy":"admin-test-01","updatedByName":"Master Super Admin"},{"id":"cs-selling","pageKey":"selling","pageName":"Selling","pageType":"RE-Service","isComingSoon":false,"remarks":"Default live state","route":"/services/selling","updatedAt":"2026-11-01T17:26:48.104Z","updatedBy":"admin-test-01","updatedByName":"Master Super Admin"},{"id":"cs-renting","pageKey":"renting","pageName":"Renting","pageType":"RE-Service","isComingSoon":false,"remarks":"Default live state","route":"/services/renting","updatedAt":"2026-11-01T17:26:48.107Z","updatedBy":"admin-test-01","updatedByName":"Master Super Admin"},{"id":"cs-leasing","pageKey":"leasing","pageName":"Leasing","pageType":"RE-Service","isComingSoon":false,"remarks":"Default live state","route":"/services/leasing","updatedAt":"2026-11-01T17:26:48.110Z","updatedBy":"admin-test-01","updatedByName":"Master Super Admin"},{"id":"cs-pg-sharing","pageKey":"pg-sharing","pageName":"PG / Sharing","pageType":"RE-Service","isComingSoon":false,"remarks":"Default live state","route":"/services/pg-sharing","updatedAt":"2026-11-01T17:26:48.111Z","updatedBy":"admin-test-01","updatedByName":"Master Super Admin"},{"id":"cs-maintenance","pageKey":"maintenance","pageName":"Maintenance","pageType":"RE-Service","isComingSoon":true,"remarks":"Default live state","route":"/services/maintenance","updatedAt":"2026-11-01T17:26:48.113Z","updatedBy":"876cba10-abb8-4741-bfb8-0290d86579e6","updatedByName":"Super Admin"},{"id":"cs-inspection","pageKey":"inspection","pageName":"Inspection","pageType":"RE-Service","isComingSoon":true,"remarks":"Default live state","route":"/services/inspection","updatedAt":"2026-11-01T17:26:48.114Z","updatedBy":"876cba10-abb8-4741-bfb8-0290d86579e6","updatedByName":"Super Admin"},{"id":"cs-document-drafting","pageKey":"document-drafting","pageName":"Document Drafting","pageType":"RE-Service","isComingSoon":true,"remarks":"Default live state","route":"/services/document-drafting","updatedAt":"2026-11-01T17:26:48.116Z","updatedBy":"876cba10-abb8-4741-bfb8-0290d86579e6","updatedByName":"Super Admin"},{"id":"cs-documentation","pageKey":"documentation","pageName":"Documentation","pageType":"RE-Service","isComingSoon":true,"remarks":"Default live state","route":"/services/documentation","updatedAt":"2026-11-01T17:26:48.117Z","updatedBy":"876cba10-abb8-4741-bfb8-0290d86579e6","updatedByName":"Super Admin"},{"id":"cs-legal-reference","pageKey":"legal-reference","pageName":"Legal Reference","pageType":"RE-Service","isComingSoon":true,"remarks":"Default live state","route":"/services/legal-reference","updatedAt":"2026-11-01T11:56:49.659Z","updatedBy":"876cba10-abb8-4741-bfb8-0290d86579e6","updatedByName":"Super Admin"},{"id":"cs-contact","pageKey":"contact","pageName":"Contact","pageType":"Static Page","isComingSoon":false,"remarks":"Default live state","route":"/contact","updatedAt":"2026-11-01T17:26:48.120Z","updatedBy":"876cba10-abb8-4741-bfb8-0290d86579e6","updatedByName":"Rajesh Kumar"},{"id":"cs-about-us","pageKey":"about-us","pageName":"About Us","pageType":"Static Page","isComingSoon":false,"remarks":"Default live state","route":"/about","updatedAt":"2026-11-01T17:26:48.122Z","updatedBy":"876cba10-abb8-4741-bfb8-0290d86579e6","updatedByName":"Rajesh Kumar"},{"id":"cs-properties","pageKey":"properties","pageName":"Properties Marketplace","pageType":"Public Section","isComingSoon":false,"remarks":"Default live state","route":"/properties","updatedAt":"2026-11-01T17:26:48.124Z","updatedBy":"admin-test-01","updatedByName":"Master Super Admin"}]	2026-11-01 11:56:49.662
site_settings_contact	{"hero":{"badge":"We are here to help","heading":"Let's Start a Conversation","subtitle":"Have questions about our premium property services, verified requirements, or legal assistance? Our dedicated advisory team is always available."},"getInTouch":{"heading":"Get in Touch","description":"Fill out the form and our property specialist will reach out within 24 hours. For urgent inquiries, use our direct telephone line.","callUs":{"heading":"CALL US DIRECTLY","phone":"+91 8000 123 456","hours":"Mon – Sat, 9:00 AM – 7:00 PM IST"},"emailSupport":{"heading":"EMAIL SUPPORT","email":"support@rentahouse.in","responseNote":"Typical response within 2 hours"},"headquarters":{"heading":"HEADQUARTERS","orgName":"RE OneStopPage","building":"Corporate Towers","street":"Outer Ring Road","locality":"Level 8","city":"Bengaluru","state":"Karnataka","postalCode":"560103","country":"India"},"privacyText":"Your contact details are never shared with unauthorized third parties or unverified brokers."},"sendUsMessage":{"heading":"Send Us a Message","description":"Please provide your details below and specify what you need help with.","buttonText":"Send Contact Message"}}	2026-10-31 08:53:19.314
site_settings_inquire	{"hero":{"badge":"PROPERTY INQUIRY","heading":"Let our experts find your perfect match.","headingHighlight":"perfect","subtitle":"Tell us exactly what you're looking for, and our dedicated team will handpick the best options that meet your unique requirements."},"propertyRequirements":{"heading":"Property Requirements","instructions":"Select your preferred purpose, property category, and location specifications."},"whyInquire":{"heading":"Why Inquire?","description":"Our premium concierge service helps you skip the scrolling and get directly to properties that matter.","features":[{"id":"feat-1","icon":"ClipboardList","title":"Tailored Matches","desc":"Get properties that exactly match your criteria."},{"id":"feat-2","icon":"ShieldCheck","title":"Verified Listings","desc":"100% verified properties and owners."},{"id":"feat-3","icon":"HeadphonesIcon","title":"Expert Advice","desc":"Dedicated relationship manager for guidance."}],"ownerCard":{"title":"Are you a property owner?","description":"List your property with us and reach thousands of verified buyers and tenants.","ctaText":"List Property Free","ctaLink":"/services/selling"}}}	2026-10-31 08:53:19.727
site_settings_about	{"hero":{"badge":"Who We Are","heading":"Redefining Real Estate Excellence.","headingHighlight":"Real Estate","subtitle":"Your trusted partner in navigating the complex world of real estate. We make buying, selling, and renting seamless, transparent, and rewarding.","bgImage":"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80"},"stats":[{"id":"stat-1","icon":"Building2","count":"5,000+","label":"Premium Properties","desc":"Curated listings across the country"},{"id":"stat-2","icon":"Users","count":"10,000+","label":"Happy Clients","desc":"Families and businesses served"},{"id":"stat-3","icon":"Trophy","count":"15+","label":"Years Experience","desc":"Industry-leading expertise"},{"id":"stat-4","icon":"Target","count":"12","label":"Major Cities","desc":"Expanding our footprint globally"}],"story":{"badge":"Our Story","heading":"A Legacy of Trust & Excellence","paragraphs":["Founded with a vision to revolutionize the real estate experience, Re One Stop Page has grown from a small local agency into a comprehensive property platform. We recognized early on that clients were tired of bouncing between different specialists.","That's why we built a unified ecosystem. Whether you're a first-time homebuyer, a business looking for warehouse space, or an investor seeking prime commercial land, our platform and dedicated experts provide everything you need under one roof."],"imageUrl":"https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80","testimonialText":"The most professional real estate agency we've ever worked with.","ctaText":"Explore Properties","ctaLink":"/properties"},"coreValues":{"heading":"Our Core Values","subtitle":"The principles that guide every interaction, negotiation, and decision we make at Re One Stop Page.","values":[{"id":"val-1","icon":"ShieldCheck","title":"Trust & Transparency","desc":"Every transaction is an open book. We believe in building relationships through absolute honesty."},{"id":"val-2","icon":"Gem","title":"Premium Quality","desc":"We curate only the finest properties, ensuring that our listings meet the highest standards of luxury."},{"id":"val-3","icon":"Briefcase","title":"Expert Guidance","desc":"Our experienced agents provide unmatched market insights to help you make the best decisions."}]},"bottomHero":{"heading":"Ready to find your perfect property?","subtitle":"Contact our advisory team today for exclusive property deals and tailored consulting.","ctaText":"Contact Our Experts","ctaLink":"/contact"}}	2026-10-31 08:53:51.838
platform_data_mode	{"mode":"DEMO","updatedAt":"2026-12-13T12:25:16.716Z","updatedByEmail":"admin@rentahouse.in"}	2026-12-13 12:25:16.731
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."User" (id, email, "passwordHash", name, phone, role, avatar, "isEmailVerified", "emailVerificationToken", "passwordResetToken", "createdAt", "updatedAt", "customId", "isApproved", "isSuspended", "plainPassword", "isSuperAdmin", "passwordResetExpires") FROM stdin;
99031beb-8bc4-4635-ba71-89377d8a8023	priya.patel@gmail.com	$2b$10$rDzgZ2gmULtB02.GxtoRDuOS25bWTb72ImYB2PoQDL/BIYVOE/tHu	Priya Patel	9823456789	OWNER	https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80	t	\N	\N	2026-10-17 09:49:07.219	2026-10-17 09:49:07.219	\N	f	f	\N	f	\N
2ed74a78-bf8b-4164-b1fb-11166ebf09ec	arjun.das@gmail.com	$2b$10$rDzgZ2gmULtB02.GxtoRDukTqlvzEmTadGbHJ.3VtswdtU4.B99I6	Arjun Das	9856789012	USER	https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80	t	\N	\N	2026-10-17 09:49:07.221	2026-10-17 17:27:07.762	\N	t	f	\N	f	\N
dd0d980f-37af-4da8-be35-f9a99adc3ebd	vikram.singh@agent.com	$2b$10$rDzgZ2gmULtB02.GxtoRDuZON1DW0ZnE3bwbtM82H.UATTvOIRjkm	Vikram Singh	9823456789	AGENT	https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80	t	\N	\N	2026-10-17 09:49:07.22	2026-10-17 19:06:06.073	\N	t	f	\N	f	\N
a2c93bb2-d2de-45be-9641-197372657fd6	kavita.jain@agent.com	$2b$10$rDzgZ2gmULtB02.GxtoRDuZON1DW0ZnE3bwbtM82H.UATTvOIRjkm	Kavita Jain	9845678901	AGENT	https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80	t	\N	\N	2026-10-17 09:49:07.22	2026-11-01 11:48:41.747	\N	f	f	\N	f	\N
c3ae8a8b-e0f7-4cd5-b6e2-0fb373cafe0b	amit.sharma@gmail.com	$2b$10$rDzgZ2gmULtB02.GxtoRDuOS25bWTb72ImYB2PoQDL/BIYVOE/tHu	Amit Sharma	9812345670	OWNER	https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80	t	\N	\N	2026-10-17 09:49:07.218	2026-12-13 07:38:24.156	\N	t	f	\N	f	\N
876cba10-abb8-4741-bfb8-0290d86579e6	admin@rentahouse.in	$2b$10$rDzgZ2gmULtB02.GxtoRDuCBUO5WGWGUYF/pSQEvR2oppezIU2hnG	Super Admin	9876543210	ADMIN		t	\N	\N	2026-10-17 09:49:07.214	2026-12-13 10:20:57.452	\N	t	f	\N	t	\N
\.


--
-- Data for Name: UserGroup; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."UserGroup" (id, name, description, "createdAt", "updatedAt") FROM stdin;
ca6a9906-3314-460b-934a-6390a37d9094	Buying Specialists	Authorized team handling property acquisition, buyer requirements, and matching.	2026-10-19 12:26:20.848	2026-10-19 12:26:20.848
24e1213b-5cd8-4d90-9971-8850fba9e07d	Legal & Documentation	Advocates and paralegals handling document drafting, title verification, and legal reference.	2026-10-19 12:26:20.849	2026-10-19 12:26:20.849
\.


--
-- Data for Name: Visit; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Visit" (id, "propertyId", "visitorId", date, "timeSlot", status, type, message, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: _ConversationParticipants; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."_ConversationParticipants" ("A", "B") FROM stdin;
\.


--
-- Data for Name: _UserGroupMembers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."_UserGroupMembers" ("A", "B") FROM stdin;
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
352ce311-0031-462e-81f5-1aba6aafda58	e1957e9dc740f12dfe62709936fb886af1a1eff02a7d8993977565cc59a8272f	2026-10-17 15:18:17.329767+05:30	20260717072647_init	\N	\N	2026-10-17 15:18:17.176716+05:30	1
\.


--
-- Data for Name: coming_soon_settings; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.coming_soon_settings (id, page_key, page_name, page_type, is_coming_soon, remarks, route, updated_at, updated_by, updated_by_name) FROM stdin;
cs-buying	buying	Buying	RE-Service	f	Default live state	/services/buying	2026-11-01 17:26:49.668	admin-test-01	Master Super Admin
cs-selling	selling	Selling	RE-Service	f	Default live state	/services/selling	2026-11-01 17:26:49.671	admin-test-01	Master Super Admin
cs-renting	renting	Renting	RE-Service	f	Default live state	/services/renting	2026-11-01 17:26:49.673	admin-test-01	Master Super Admin
cs-leasing	leasing	Leasing	RE-Service	f	Default live state	/services/leasing	2026-11-01 17:26:49.676	admin-test-01	Master Super Admin
cs-pg-sharing	pg-sharing	PG / Sharing	RE-Service	f	Default live state	/services/pg-sharing	2026-11-01 17:26:49.68	admin-test-01	Master Super Admin
cs-maintenance	maintenance	Maintenance	RE-Service	t	Default live state	/services/maintenance	2026-11-01 17:26:49.683	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin
cs-inspection	inspection	Inspection	RE-Service	t	Default live state	/services/inspection	2026-11-01 17:26:49.685	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin
cs-document-drafting	document-drafting	Document Drafting	RE-Service	t	Default live state	/services/document-drafting	2026-11-01 17:26:49.687	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin
cs-documentation	documentation	Documentation	RE-Service	t	Default live state	/services/documentation	2026-11-01 17:26:49.69	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin
cs-legal-reference	legal-reference	Legal Reference	RE-Service	t	Default live state	/services/legal-reference	2026-11-01 17:26:49.693	876cba10-abb8-4741-bfb8-0290d86579e6	Super Admin
cs-contact	contact	Contact	Static Page	f	Default live state	/contact	2026-11-01 17:26:49.696	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar
cs-about-us	about-us	About Us	Static Page	f	Default live state	/about	2026-11-01 17:26:49.698	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar
cs-properties	properties	Properties Marketplace	Public Section	f	Default live state	/properties	2026-11-01 17:26:49.7	admin-test-01	Master Super Admin
cs-home	home	Home Page	Home Page	f	Default live state	/	2026-11-01 17:26:49.665	876cba10-abb8-4741-bfb8-0290d86579e6	Rajesh Kumar
\.


--
-- Name: Advertisement Advertisement_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Advertisement"
    ADD CONSTRAINT "Advertisement_pkey" PRIMARY KEY (id);


--
-- Name: AgentProfile AgentProfile_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."AgentProfile"
    ADD CONSTRAINT "AgentProfile_pkey" PRIMARY KEY (id);


--
-- Name: Amenity Amenity_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Amenity"
    ADD CONSTRAINT "Amenity_pkey" PRIMARY KEY (id);


--
-- Name: AuditLog AuditLog_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."AuditLog"
    ADD CONSTRAINT "AuditLog_pkey" PRIMARY KEY (id);


--
-- Name: City City_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."City"
    ADD CONSTRAINT "City_pkey" PRIMARY KEY (id);


--
-- Name: Conversation Conversation_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Conversation"
    ADD CONSTRAINT "Conversation_pkey" PRIMARY KEY (id);


--
-- Name: Enquiry Enquiry_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Enquiry"
    ADD CONSTRAINT "Enquiry_pkey" PRIMARY KEY (id);


--
-- Name: Favourite Favourite_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Favourite"
    ADD CONSTRAINT "Favourite_pkey" PRIMARY KEY (id);


--
-- Name: Locality Locality_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Locality"
    ADD CONSTRAINT "Locality_pkey" PRIMARY KEY (id);


--
-- Name: Message Message_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Message"
    ADD CONSTRAINT "Message_pkey" PRIMARY KEY (id);


--
-- Name: Notification Notification_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Notification"
    ADD CONSTRAINT "Notification_pkey" PRIMARY KEY (id);


--
-- Name: PropertyAmenity PropertyAmenity_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PropertyAmenity"
    ADD CONSTRAINT "PropertyAmenity_pkey" PRIMARY KEY ("propertyId", "amenityId");


--
-- Name: PropertyImage PropertyImage_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PropertyImage"
    ADD CONSTRAINT "PropertyImage_pkey" PRIMARY KEY (id);


--
-- Name: PropertyReport PropertyReport_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PropertyReport"
    ADD CONSTRAINT "PropertyReport_pkey" PRIMARY KEY (id);


--
-- Name: PropertyRequirement PropertyRequirement_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PropertyRequirement"
    ADD CONSTRAINT "PropertyRequirement_pkey" PRIMARY KEY (id);


--
-- Name: Property Property_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Property"
    ADD CONSTRAINT "Property_pkey" PRIMARY KEY (id);


--
-- Name: ReService ReService_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ReService"
    ADD CONSTRAINT "ReService_pkey" PRIMARY KEY (id);


--
-- Name: RecentlyViewed RecentlyViewed_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RecentlyViewed"
    ADD CONSTRAINT "RecentlyViewed_pkey" PRIMARY KEY (id);


--
-- Name: RequirementMatch RequirementMatch_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RequirementMatch"
    ADD CONSTRAINT "RequirementMatch_pkey" PRIMARY KEY (id);


--
-- Name: Review Review_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Review"
    ADD CONSTRAINT "Review_pkey" PRIMARY KEY (id);


--
-- Name: ServiceAssignment ServiceAssignment_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ServiceAssignment"
    ADD CONSTRAINT "ServiceAssignment_pkey" PRIMARY KEY (id);


--
-- Name: SystemSetting SystemSetting_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."SystemSetting"
    ADD CONSTRAINT "SystemSetting_pkey" PRIMARY KEY (key);


--
-- Name: UserGroup UserGroup_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."UserGroup"
    ADD CONSTRAINT "UserGroup_pkey" PRIMARY KEY (id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: Visit Visit_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Visit"
    ADD CONSTRAINT "Visit_pkey" PRIMARY KEY (id);


--
-- Name: _ConversationParticipants _ConversationParticipants_AB_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."_ConversationParticipants"
    ADD CONSTRAINT "_ConversationParticipants_AB_pkey" PRIMARY KEY ("A", "B");


--
-- Name: _UserGroupMembers _UserGroupMembers_AB_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."_UserGroupMembers"
    ADD CONSTRAINT "_UserGroupMembers_AB_pkey" PRIMARY KEY ("A", "B");


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: coming_soon_settings coming_soon_settings_page_key_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.coming_soon_settings
    ADD CONSTRAINT coming_soon_settings_page_key_key UNIQUE (page_key);


--
-- Name: coming_soon_settings coming_soon_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.coming_soon_settings
    ADD CONSTRAINT coming_soon_settings_pkey PRIMARY KEY (id);


--
-- Name: Advertisement_displayOrder_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Advertisement_displayOrder_idx" ON public."Advertisement" USING btree ("displayOrder");


--
-- Name: Advertisement_isActive_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Advertisement_isActive_idx" ON public."Advertisement" USING btree ("isActive");


--
-- Name: Advertisement_isExclusive_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Advertisement_isExclusive_idx" ON public."Advertisement" USING btree ("isExclusive");


--
-- Name: Advertisement_isTest_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Advertisement_isTest_idx" ON public."Advertisement" USING btree ("isTest");


--
-- Name: Advertisement_placement_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Advertisement_placement_idx" ON public."Advertisement" USING btree (placement);


--
-- Name: AgentProfile_userId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "AgentProfile_userId_key" ON public."AgentProfile" USING btree ("userId");


--
-- Name: Amenity_name_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Amenity_name_key" ON public."Amenity" USING btree (name);


--
-- Name: AuditLog_action_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "AuditLog_action_idx" ON public."AuditLog" USING btree (action);


--
-- Name: AuditLog_serviceId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "AuditLog_serviceId_idx" ON public."AuditLog" USING btree ("serviceId");


--
-- Name: AuditLog_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "AuditLog_status_idx" ON public."AuditLog" USING btree (status);


--
-- Name: AuditLog_timestamp_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "AuditLog_timestamp_idx" ON public."AuditLog" USING btree ("timestamp");


--
-- Name: AuditLog_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "AuditLog_userId_idx" ON public."AuditLog" USING btree ("userId");


--
-- Name: City_name_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "City_name_key" ON public."City" USING btree (name);


--
-- Name: City_slug_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "City_slug_key" ON public."City" USING btree (slug);


--
-- Name: Conversation_propertyId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Conversation_propertyId_idx" ON public."Conversation" USING btree ("propertyId");


--
-- Name: Conversation_updatedAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Conversation_updatedAt_idx" ON public."Conversation" USING btree ("updatedAt");


--
-- Name: Enquiry_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Enquiry_createdAt_idx" ON public."Enquiry" USING btree ("createdAt");


--
-- Name: Enquiry_propertyId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Enquiry_propertyId_idx" ON public."Enquiry" USING btree ("propertyId");


--
-- Name: Enquiry_senderId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Enquiry_senderId_idx" ON public."Enquiry" USING btree ("senderId");


--
-- Name: Enquiry_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Enquiry_status_idx" ON public."Enquiry" USING btree (status);


--
-- Name: Favourite_propertyId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Favourite_propertyId_idx" ON public."Favourite" USING btree ("propertyId");


--
-- Name: Favourite_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Favourite_userId_idx" ON public."Favourite" USING btree ("userId");


--
-- Name: Favourite_userId_propertyId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Favourite_userId_propertyId_key" ON public."Favourite" USING btree ("userId", "propertyId");


--
-- Name: Locality_cityId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Locality_cityId_idx" ON public."Locality" USING btree ("cityId");


--
-- Name: Locality_name_cityId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Locality_name_cityId_key" ON public."Locality" USING btree (name, "cityId");


--
-- Name: Message_conversationId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Message_conversationId_idx" ON public."Message" USING btree ("conversationId");


--
-- Name: Message_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Message_createdAt_idx" ON public."Message" USING btree ("createdAt");


--
-- Name: Message_isRead_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Message_isRead_idx" ON public."Message" USING btree ("isRead");


--
-- Name: Message_receiverId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Message_receiverId_idx" ON public."Message" USING btree ("receiverId");


--
-- Name: Message_senderId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Message_senderId_idx" ON public."Message" USING btree ("senderId");


--
-- Name: Notification_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Notification_createdAt_idx" ON public."Notification" USING btree ("createdAt");


--
-- Name: Notification_isRead_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Notification_isRead_idx" ON public."Notification" USING btree ("isRead");


--
-- Name: Notification_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Notification_userId_idx" ON public."Notification" USING btree ("userId");


--
-- Name: PropertyAmenity_amenityId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyAmenity_amenityId_idx" ON public."PropertyAmenity" USING btree ("amenityId");


--
-- Name: PropertyAmenity_propertyId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyAmenity_propertyId_idx" ON public."PropertyAmenity" USING btree ("propertyId");


--
-- Name: PropertyImage_isPrimary_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyImage_isPrimary_idx" ON public."PropertyImage" USING btree ("isPrimary");


--
-- Name: PropertyImage_propertyId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyImage_propertyId_idx" ON public."PropertyImage" USING btree ("propertyId");


--
-- Name: PropertyReport_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyReport_createdAt_idx" ON public."PropertyReport" USING btree ("createdAt");


--
-- Name: PropertyReport_propertyId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyReport_propertyId_idx" ON public."PropertyReport" USING btree ("propertyId");


--
-- Name: PropertyReport_reporterId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyReport_reporterId_idx" ON public."PropertyReport" USING btree ("reporterId");


--
-- Name: PropertyRequirement_category_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyRequirement_category_idx" ON public."PropertyRequirement" USING btree (category);


--
-- Name: PropertyRequirement_city_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyRequirement_city_idx" ON public."PropertyRequirement" USING btree (city);


--
-- Name: PropertyRequirement_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyRequirement_createdAt_idx" ON public."PropertyRequirement" USING btree ("createdAt");


--
-- Name: PropertyRequirement_requirementCode_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "PropertyRequirement_requirementCode_key" ON public."PropertyRequirement" USING btree ("requirementCode");


--
-- Name: PropertyRequirement_service_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyRequirement_service_idx" ON public."PropertyRequirement" USING btree (service);


--
-- Name: PropertyRequirement_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyRequirement_status_idx" ON public."PropertyRequirement" USING btree (status);


--
-- Name: PropertyRequirement_subcategory_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyRequirement_subcategory_idx" ON public."PropertyRequirement" USING btree (subcategory);


--
-- Name: PropertyRequirement_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PropertyRequirement_userId_idx" ON public."PropertyRequirement" USING btree ("userId");


--
-- Name: Property_bedrooms_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_bedrooms_idx" ON public."Property" USING btree (bedrooms);


--
-- Name: Property_category_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_category_idx" ON public."Property" USING btree (category);


--
-- Name: Property_cityId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_cityId_idx" ON public."Property" USING btree ("cityId");


--
-- Name: Property_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_createdAt_idx" ON public."Property" USING btree ("createdAt");


--
-- Name: Property_isFeatured_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_isFeatured_idx" ON public."Property" USING btree ("isFeatured");


--
-- Name: Property_localityId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_localityId_idx" ON public."Property" USING btree ("localityId");


--
-- Name: Property_ownerId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_ownerId_idx" ON public."Property" USING btree ("ownerId");


--
-- Name: Property_ownerType_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_ownerType_idx" ON public."Property" USING btree ("ownerType");


--
-- Name: Property_price_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_price_idx" ON public."Property" USING btree (price);


--
-- Name: Property_propertyType_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_propertyType_idx" ON public."Property" USING btree ("propertyType");


--
-- Name: Property_slug_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Property_slug_key" ON public."Property" USING btree (slug);


--
-- Name: Property_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_status_idx" ON public."Property" USING btree (status);


--
-- Name: Property_subcategory_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_subcategory_idx" ON public."Property" USING btree (subcategory);


--
-- Name: Property_transactionType_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Property_transactionType_idx" ON public."Property" USING btree ("transactionType");


--
-- Name: ReService_displayOrder_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ReService_displayOrder_idx" ON public."ReService" USING btree ("displayOrder");


--
-- Name: ReService_isActive_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ReService_isActive_idx" ON public."ReService" USING btree ("isActive");


--
-- Name: ReService_showOnHome_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ReService_showOnHome_idx" ON public."ReService" USING btree ("showOnHome");


--
-- Name: ReService_slug_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ReService_slug_idx" ON public."ReService" USING btree (slug);


--
-- Name: ReService_slug_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "ReService_slug_key" ON public."ReService" USING btree (slug);


--
-- Name: RecentlyViewed_propertyId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "RecentlyViewed_propertyId_idx" ON public."RecentlyViewed" USING btree ("propertyId");


--
-- Name: RecentlyViewed_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "RecentlyViewed_userId_idx" ON public."RecentlyViewed" USING btree ("userId");


--
-- Name: RecentlyViewed_userId_propertyId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "RecentlyViewed_userId_propertyId_key" ON public."RecentlyViewed" USING btree ("userId", "propertyId");


--
-- Name: RecentlyViewed_viewedAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "RecentlyViewed_viewedAt_idx" ON public."RecentlyViewed" USING btree ("viewedAt");


--
-- Name: RequirementMatch_actionStatus_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "RequirementMatch_actionStatus_idx" ON public."RequirementMatch" USING btree ("actionStatus");


--
-- Name: RequirementMatch_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "RequirementMatch_createdAt_idx" ON public."RequirementMatch" USING btree ("createdAt");


--
-- Name: RequirementMatch_propertyId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "RequirementMatch_propertyId_idx" ON public."RequirementMatch" USING btree ("propertyId");


--
-- Name: RequirementMatch_requirementId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "RequirementMatch_requirementId_idx" ON public."RequirementMatch" USING btree ("requirementId");


--
-- Name: RequirementMatch_requirementId_propertyId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "RequirementMatch_requirementId_propertyId_key" ON public."RequirementMatch" USING btree ("requirementId", "propertyId");


--
-- Name: Review_agentProfileId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Review_agentProfileId_idx" ON public."Review" USING btree ("agentProfileId");


--
-- Name: Review_reviewerId_agentProfileId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Review_reviewerId_agentProfileId_key" ON public."Review" USING btree ("reviewerId", "agentProfileId");


--
-- Name: Review_reviewerId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Review_reviewerId_idx" ON public."Review" USING btree ("reviewerId");


--
-- Name: ServiceAssignment_groupId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ServiceAssignment_groupId_idx" ON public."ServiceAssignment" USING btree ("groupId");


--
-- Name: ServiceAssignment_serviceId_groupId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "ServiceAssignment_serviceId_groupId_key" ON public."ServiceAssignment" USING btree ("serviceId", "groupId");


--
-- Name: ServiceAssignment_serviceId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ServiceAssignment_serviceId_idx" ON public."ServiceAssignment" USING btree ("serviceId");


--
-- Name: ServiceAssignment_serviceId_userId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "ServiceAssignment_serviceId_userId_key" ON public."ServiceAssignment" USING btree ("serviceId", "userId");


--
-- Name: ServiceAssignment_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ServiceAssignment_userId_idx" ON public."ServiceAssignment" USING btree ("userId");


--
-- Name: UserGroup_name_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "UserGroup_name_idx" ON public."UserGroup" USING btree (name);


--
-- Name: UserGroup_name_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "UserGroup_name_key" ON public."UserGroup" USING btree (name);


--
-- Name: User_customId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "User_customId_key" ON public."User" USING btree ("customId");


--
-- Name: User_email_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "User_email_idx" ON public."User" USING btree (email);


--
-- Name: User_email_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "User_email_key" ON public."User" USING btree (email);


--
-- Name: User_role_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "User_role_idx" ON public."User" USING btree (role);


--
-- Name: Visit_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Visit_createdAt_idx" ON public."Visit" USING btree ("createdAt");


--
-- Name: Visit_date_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Visit_date_idx" ON public."Visit" USING btree (date);


--
-- Name: Visit_propertyId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Visit_propertyId_idx" ON public."Visit" USING btree ("propertyId");


--
-- Name: Visit_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Visit_status_idx" ON public."Visit" USING btree (status);


--
-- Name: Visit_visitorId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Visit_visitorId_idx" ON public."Visit" USING btree ("visitorId");


--
-- Name: _ConversationParticipants_B_index; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "_ConversationParticipants_B_index" ON public."_ConversationParticipants" USING btree ("B");


--
-- Name: _UserGroupMembers_B_index; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "_UserGroupMembers_B_index" ON public."_UserGroupMembers" USING btree ("B");


--
-- Name: AgentProfile AgentProfile_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."AgentProfile"
    ADD CONSTRAINT "AgentProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: AuditLog AuditLog_serviceId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."AuditLog"
    ADD CONSTRAINT "AuditLog_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES public."ReService"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Conversation Conversation_propertyId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Conversation"
    ADD CONSTRAINT "Conversation_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES public."Property"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Enquiry Enquiry_propertyId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Enquiry"
    ADD CONSTRAINT "Enquiry_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES public."Property"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Enquiry Enquiry_senderId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Enquiry"
    ADD CONSTRAINT "Enquiry_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Favourite Favourite_propertyId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Favourite"
    ADD CONSTRAINT "Favourite_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES public."Property"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Favourite Favourite_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Favourite"
    ADD CONSTRAINT "Favourite_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Locality Locality_cityId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Locality"
    ADD CONSTRAINT "Locality_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES public."City"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Message Message_conversationId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Message"
    ADD CONSTRAINT "Message_conversationId_fkey" FOREIGN KEY ("conversationId") REFERENCES public."Conversation"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Message Message_receiverId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Message"
    ADD CONSTRAINT "Message_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Message Message_senderId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Message"
    ADD CONSTRAINT "Message_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Notification Notification_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Notification"
    ADD CONSTRAINT "Notification_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PropertyAmenity PropertyAmenity_amenityId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PropertyAmenity"
    ADD CONSTRAINT "PropertyAmenity_amenityId_fkey" FOREIGN KEY ("amenityId") REFERENCES public."Amenity"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PropertyAmenity PropertyAmenity_propertyId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PropertyAmenity"
    ADD CONSTRAINT "PropertyAmenity_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES public."Property"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PropertyImage PropertyImage_propertyId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PropertyImage"
    ADD CONSTRAINT "PropertyImage_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES public."Property"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PropertyReport PropertyReport_propertyId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PropertyReport"
    ADD CONSTRAINT "PropertyReport_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES public."Property"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PropertyReport PropertyReport_reporterId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PropertyReport"
    ADD CONSTRAINT "PropertyReport_reporterId_fkey" FOREIGN KEY ("reporterId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PropertyRequirement PropertyRequirement_assignedAdminId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PropertyRequirement"
    ADD CONSTRAINT "PropertyRequirement_assignedAdminId_fkey" FOREIGN KEY ("assignedAdminId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: PropertyRequirement PropertyRequirement_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PropertyRequirement"
    ADD CONSTRAINT "PropertyRequirement_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Property Property_cityId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Property"
    ADD CONSTRAINT "Property_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES public."City"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Property Property_localityId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Property"
    ADD CONSTRAINT "Property_localityId_fkey" FOREIGN KEY ("localityId") REFERENCES public."Locality"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Property Property_ownerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Property"
    ADD CONSTRAINT "Property_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: RecentlyViewed RecentlyViewed_propertyId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RecentlyViewed"
    ADD CONSTRAINT "RecentlyViewed_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES public."Property"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: RecentlyViewed RecentlyViewed_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RecentlyViewed"
    ADD CONSTRAINT "RecentlyViewed_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: RequirementMatch RequirementMatch_propertyId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RequirementMatch"
    ADD CONSTRAINT "RequirementMatch_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES public."Property"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: RequirementMatch RequirementMatch_requirementId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RequirementMatch"
    ADD CONSTRAINT "RequirementMatch_requirementId_fkey" FOREIGN KEY ("requirementId") REFERENCES public."PropertyRequirement"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Review Review_agentProfileId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Review"
    ADD CONSTRAINT "Review_agentProfileId_fkey" FOREIGN KEY ("agentProfileId") REFERENCES public."AgentProfile"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Review Review_reviewerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Review"
    ADD CONSTRAINT "Review_reviewerId_fkey" FOREIGN KEY ("reviewerId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ServiceAssignment ServiceAssignment_groupId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ServiceAssignment"
    ADD CONSTRAINT "ServiceAssignment_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES public."UserGroup"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ServiceAssignment ServiceAssignment_serviceId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ServiceAssignment"
    ADD CONSTRAINT "ServiceAssignment_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES public."ReService"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ServiceAssignment ServiceAssignment_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ServiceAssignment"
    ADD CONSTRAINT "ServiceAssignment_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Visit Visit_propertyId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Visit"
    ADD CONSTRAINT "Visit_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES public."Property"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Visit Visit_visitorId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Visit"
    ADD CONSTRAINT "Visit_visitorId_fkey" FOREIGN KEY ("visitorId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: _ConversationParticipants _ConversationParticipants_A_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."_ConversationParticipants"
    ADD CONSTRAINT "_ConversationParticipants_A_fkey" FOREIGN KEY ("A") REFERENCES public."Conversation"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: _ConversationParticipants _ConversationParticipants_B_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."_ConversationParticipants"
    ADD CONSTRAINT "_ConversationParticipants_B_fkey" FOREIGN KEY ("B") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: _UserGroupMembers _UserGroupMembers_A_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."_UserGroupMembers"
    ADD CONSTRAINT "_UserGroupMembers_A_fkey" FOREIGN KEY ("A") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: _UserGroupMembers _UserGroupMembers_B_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."_UserGroupMembers"
    ADD CONSTRAINT "_UserGroupMembers_B_fkey" FOREIGN KEY ("B") REFERENCES public."UserGroup"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict W6MnCFG4XipkfztpUYb8QhIy6S58ZkobwxcGCn0QBxu2I1mW32gENGhvbkPE8fS


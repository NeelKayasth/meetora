import { Reflector } from "@nestjs/core";

import { MembershipRole } from "@meetora/platform-libraries";

export const MembershipRoles = Reflector.createDecorator<MembershipRole[]>();

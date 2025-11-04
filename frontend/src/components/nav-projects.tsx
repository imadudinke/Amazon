"use client";

import {
  Filter,
  Star,
  Tag,
  DollarSign,
  MoreHorizontal,
  Eye,
  SlidersHorizontal,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

export function NavFilter() {
  const { isMobile } = useSidebar();

  const filters = [
    {
      name: "All Products",
      icon: Filter,
      url: "/",
    },
    {
      name: "Top Rated",
      icon: Star,
      url: "/top-rated",
    },
    {
      name: "On Sale",
      icon: Tag,
      url: "/sale",
    },
    {
      name: "Price Range",
      icon: DollarSign,
      url: "/price",
    },
  ];

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel className="text-gray-700 text-sm font-semibold">
        Filters
      </SidebarGroupLabel>

      <SidebarMenu>
        {filters.map((item) => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton asChild>
              <a
                href={item.url}
                className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <item.icon className="h-4 w-4" />
                <span className="font-medium">{item.name}</span>
              </a>
            </SidebarMenuButton>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuAction showOnHover>
                  <MoreHorizontal />
                  <span className="sr-only">More options</span>
                </SidebarMenuAction>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-48 rounded-lg"
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <DropdownMenuItem>
                  <Eye className="text-muted-foreground" />
                  <span>View {item.name}</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <SlidersHorizontal className="text-muted-foreground" />
                  <span>Customize Filter</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Trash2 className="text-muted-foreground" />
                  <span>Remove Filter</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        ))}

        <SidebarMenuItem>
          <SidebarMenuButton className="text-gray-500 hover:text-blue-500 transition-colors">
            <MoreHorizontal />
            <span>More Filters</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}

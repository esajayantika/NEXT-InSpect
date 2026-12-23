"use client";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const ShortandFilter = () => {
  const [position, setPosition] = useState("largest absolute");
  const [showNotScanned, setShowNotScanned] = useState(false);
  const [showHighValue, setShowHighValue] = useState(false);
  const [showAbnormal, setShowAbnormal] = useState(false);
  const [showStockControl, setShowStockControl] = useState(false);
  const [showSlowMoving, setShowSlowMoving] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="outline" size="lg2" className="justify-between">
              Short and Filter <i className="bi bi-chevron-compact-down"></i>
            </Button>
          }
        />
        <DropdownMenuContent className="w-50">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Sort by Variance</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
              <DropdownMenuRadioItem value="largest absolute">Largest Absolute</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="smallest absolute">Smallest Absolute</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="highest positive">Highest Positive</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="highest negative">Highest Negative</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Filter by Issue</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuCheckboxItem checked={showNotScanned} onCheckedChange={setShowNotScanned}>
                Not Scanned
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={showHighValue} onCheckedChange={setShowHighValue}>
                High Value
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={showAbnormal} onCheckedChange={setShowAbnormal}>
                Abnormal Variance
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={showStockControl} onCheckedChange={setShowStockControl}>
                Stock Control
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={showSlowMoving} onCheckedChange={setShowSlowMoving}>
                Slow Moving
              </DropdownMenuCheckboxItem>
            </DropdownMenuGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default ShortandFilter;

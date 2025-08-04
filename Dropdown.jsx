import { ArrowDown2, ArrowUp2 } from 'iconsax-reactjs';
import PropTypes from 'prop-types';
import { useState } from 'react';
import ModalCmp from './Modal'
import { useIsMobile } from './useIsMobile';
const Dropdown = ({ title, itemsList, onSelect }) => {
    const [showItems, setShowItems] = useState(false);
    const [selectItem, setSelectItem] = useState(null);
    const isMobile = useIsMobile();

    const handleItemClick = async (item) => {
        await onSelect(item);  // <-- Call parent's handler
        setShowItems(false);
        setSelectItem(item.label)

    };

    return (
        <div>
            {/* title or select Item */}
            <div className='min-w-24 md:min-w-40 md:h-10 h-8 relative'>
                <div onClick={() => setShowItems(!showItems)}
                    className='w-full h-full rounded-2xl flex justify-around gap-2 items-center bg-accent-purple cursor-pointer py-2 px-4  text-nowrap '>
                    <span className='text-sm md:text-base'>{selectItem ?? title}</span>
                    {!showItems && <span> <ArrowDown2 className='w-4 h-4 md:w-6 md:h-6' /> </span>}
                    {showItems && <span> <ArrowUp2 className='w-4 h-4 md:w-6 md:h-6' /> </span>}
                </div>
                {showItems && !isMobile &&
                    <div>
                        <ul className='hidden md:block absolute md:top-12 left-0 w-full rounded-2xl bg-accent-purple max-h-56 overflow-y-auto hide-scrollbar gap-5 z-50'>
                            {
                                itemsList.map((item, index) => (
                                    <li key={index}
                                        onClick={() => handleItemClick(item)}
                                        className='px-4 py-2 hover:bg-background-hover cursor-pointer'>
                                        <span className='text-sm md:text-base'>{item.label}</span>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>}
            </div>
            {isMobile &&
                <ModalCmp
                    isOpen={showItems}
                    onClose={() => setShowItems(false)}
                >
                    <div className=" max-h-[50vh] overflow-y-scroll hide-scrollbar">
                        {
                            itemsList.map((item, index) => (
                                <div key={index}
                                    onClick={() => handleItemClick(item)}
                                    className='px-4 py-4 border-b  border-background-card
                                      flex justify-between items-center hover:bg-background-hover cursor-pointer
                                      '>
                                    <span className='text-sm md:text-base'>{item.label}</span>
                                    <span className="w-7 h-7 rounded-full border-2 border-accent-blue-light flex items-center justify-center">
                                        {selectItem === item.label && (
                                            <span className="w-5 h-5 rounded-full bg-accent-blue-light"></span>
                                        )}
                                    </span>
                                </div>
                            ))
                        }
                    </div>
                </ModalCmp>
            }

        </div>
    )
}

Dropdown.propTypes = {
    title: PropTypes.string,
    itemsList: PropTypes.arrayOf(
        PropTypes.shape({
            something: PropTypes.number,
            label: PropTypes.string.isRequired,
            value: PropTypes.string.isRequired
        })
    ).isRequired,
    onSelect: PropTypes.func.isRequired,
}

export default Dropdown

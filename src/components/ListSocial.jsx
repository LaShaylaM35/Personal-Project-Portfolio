import React from 'react'

export const ListSocial = ({ name, link }) => {
    return (
        <li className="list-group-item">
            <a href={link}>{name}</a>
        </li>
    )
}